import React, { useEffect, useState, useRef, forwardRef, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  ActivityIndicator,
  Pressable,
  Animated,
  type GestureResponderEvent,
} from 'react-native';
import {
  Camera,
  useCameraPermission,
  useCameraDevice,
  type CameraProps,
  type CodeScanner,
} from 'react-native-vision-camera';

interface CameraViewProps {
  codeScanner?: CodeScanner;
  isActive?: boolean;
  torch?: 'on' | 'off';
  enableTapToFocus?: boolean;
  onPermissionDenied?: () => void;
}

export const CameraView = forwardRef<Camera, CameraViewProps>(
  (
    {
      codeScanner,
      isActive = true,
      torch = 'off',
      enableTapToFocus = false,
      onPermissionDenied,
    },
    ref
  ) => {
    const { hasPermission, requestPermission } = useCameraPermission();
    const device = useCameraDevice('back', {
      physicalDevices: [
        'ultra-wide-angle-camera',
        'wide-angle-camera',
        'telephoto-camera',
      ],
    });
    const internalRef = useRef<Camera>(null);

    // 合併 forwardRef + 內部 ref，確保 tap-to-focus 同外部 takePhoto 都用到同一個 instance
    const setRefs = useCallback(
      (instance: Camera | null) => {
        internalRef.current = instance;
        if (typeof ref === 'function') {
          ref(instance);
        } else if (ref) {
          (ref as React.MutableRefObject<Camera | null>).current = instance;
        }
      },
      [ref]
    );
    const cameraInstance = internalRef;

    // Tap-to-focus state
    const [focusPoint, setFocusPoint] = useState<{ x: number; y: number } | null>(null);
    const focusAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      if (!hasPermission) {
        requestPermission().then((granted) => {
          if (!granted && onPermissionDenied) {
            onPermissionDenied();
          }
        });
      }
    }, [hasPermission, requestPermission, onPermissionDenied]);

    const onError: CameraProps['onError'] = (error) => {
      console.error('Camera error:', error);
    };

    const handleTap = useCallback(
      (e: GestureResponderEvent) => {
        if (!enableTapToFocus || !device?.supportsFocus) return;

        const { locationX, locationY } = e.nativeEvent;
        const point = { x: locationX, y: locationY };

        setFocusPoint(point);
        focusAnim.setValue(1);
        Animated.timing(focusAnim, {
          toValue: 0,
          duration: 800,
          useNativeDriver: true,
        }).start(() => setFocusPoint(null));

        cameraInstance.current?.focus(point).catch(() => {
          // 部分機型 / 模式唔支援 focus，靜默忽略
        });
      },
      [enableTapToFocus, device, cameraInstance, focusAnim]
    );

    if (!hasPermission) {
      return (
        <View style={styles.container}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.permissionText}>請求相機權限中...</Text>
        </View>
      );
    }

    if (!device) {
      return (
        <View style={styles.container}>
          <Text style={styles.errorText}>找不到相機設備</Text>
        </View>
      );
    }

    return (
      <View style={styles.container}>
        <Camera
          ref={setRefs}
          style={StyleSheet.absoluteFill}
          device={device}
          isActive={isActive}
          photo
          torch={device.hasTorch ? torch : 'off'}
          codeScanner={codeScanner}
          onError={onError}
        />

        {/* Tap-to-focus overlay */}
        <Pressable style={StyleSheet.absoluteFill} onPress={handleTap}>
          <View style={styles.guideContainer} pointerEvents="none">
            <Text style={styles.guideText}>
              撳「搵條碼」搜尋條碼{'\n'}
              撳「掃描配料表」影配料表{'\n'}
              可貼近至約 5cm 自動切微距鏡頭{'\n'}
              Tap a button below to scan
            </Text>
          </View>

          {focusPoint && (
            <Animated.View
              style={[
                styles.focusRing,
                {
                  left: focusPoint.x - 30,
                  top: focusPoint.y - 30,
                  opacity: focusAnim,
                  transform: [
                    {
                      scale: focusAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: [1.2, 1],
                      }),
                    },
                  ],
                },
              ]}
            />
          )}
        </Pressable>
      </View>
    );
  }
);

CameraView.displayName = 'CameraView';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  permissionText: {
    color: '#fff',
    fontSize: 16,
    marginTop: 16,
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 16,
    textAlign: 'center',
    padding: 20,
  },
  guideContainer: {
    position: 'absolute',
    top: 100,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  guideText: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 12,
    borderRadius: 8,
  },
  focusRing: {
    position: 'absolute',
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#FFD600',
  },
});
