import React, { useEffect } from 'react';
import { StyleSheet, View, Text, ActivityIndicator } from 'react-native';
import { Camera, useCameraPermission, useCameraDevice } from 'react-native-vision-camera';
import type { FrameProcessorPerformanceSuggestion } from 'react-native-vision-camera';

interface CameraViewProps {
  frameProcessor: (frame: any) => void;
  isActive?: boolean;
  onPermissionDenied?: () => void;
}

export const CameraView: React.FC<CameraViewProps> = ({
  frameProcessor,
  isActive = true,
  onPermissionDenied,
}) => {
  const { hasPermission, requestPermission } = useCameraPermission();
  const device = useCameraDevice('back');
  
  useEffect(() => {
    if (!hasPermission) {
      requestPermission().then((granted) => {
        if (!granted && onPermissionDenied) {
          onPermissionDenied();
        }
      });
    }
  }, [hasPermission, requestPermission, onPermissionDenied]);
  
  const onError = (error: any) => {
    console.error('Camera error:', error);
  };
  
  const onFrameProcessorPerformanceSuggestionAvailable = (
    suggestion: FrameProcessorPerformanceSuggestion
  ) => {
    console.log('Frame processor performance suggestion:', suggestion);
  };
  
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
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={isActive}
        frameProcessor={frameProcessor}
        onError={onError}
        onFrameProcessorPerformanceSuggestionAvailable={
          onFrameProcessorPerformanceSuggestionAvailable
        }
        pixelFormat="yuv"
      />
      
      {/* Scan guide overlay */}
      <View style={styles.overlay}>
        <View style={styles.scanArea} />
        <Text style={styles.guideText}>
          對準條碼或配料表{'\n'}
          Align barcode or ingredients list
        </Text>
      </View>
    </View>
  );
};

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
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scanArea: {
    width: 300,
    height: 200,
    borderWidth: 2,
    borderColor: '#007AFF',
    borderRadius: 12,
    backgroundColor: 'transparent',
  },
  guideText: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    padding: 12,
    borderRadius: 8,
  },
});
