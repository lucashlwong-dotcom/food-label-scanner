import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Alert,
  SafeAreaView,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { Camera } from 'react-native-vision-camera';
import { CameraView } from '../src/components/CameraView';
import { useScanner } from '../src/hooks/useScanner';
import { useHistoryStore } from '../src/store/historyStore';
import { TAB_BAR_HEIGHT } from '../src/constants/layout';

export default function ScanScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const cameraRef = useRef<Camera>(null);
  const isCapturingRef = useRef(false);
  const { addRecord } = useHistoryStore();
  const {
    codeScanner,
    captureOCRShot,
    finishOCRSession,
    ocrSessionShots,
    clearOCRSession,
    armBarcode,
    scanResult,
    isScanning,
    isProcessingOCR,
    ocrPhase,
    isBarcodeArmed,
    startScanning,
    stopScanning,
    resetScan,
  } = useScanner({
    enableBarcode: true,
    enableOCR: true,
  });

  const [isCameraActive, setIsCameraActive] = useState(true);
  const [torchOn, setTorchOn] = useState(false);
  const shotCount = ocrSessionShots.length;
  const inOCRSession = shotCount > 0;

  useFocusEffect(
    useCallback(() => {
      setIsCameraActive(true);
      setTorchOn(false);
      isCapturingRef.current = false;
      resetScan();
      startScanning();

      return () => {
        stopScanning();
        setTorchOn(false);
      };
    }, [resetScan, startScanning, stopScanning])
  );

  useEffect(() => {
    if (!scanResult) {
      return;
    }

    if (scanResult.type === 'error') {
      Alert.alert('掃描失敗 / Scan Failed', scanResult.message);
      setIsCameraActive(true);
      resetScan();
      return;
    }

    setIsCameraActive(false);

    if (scanResult.type === 'barcode' && scanResult.product) {
      addRecord({
        type: 'barcode',
        product: scanResult.product,
      });
    } else if (scanResult.type === 'ocr' && scanResult.ocrResult) {
      addRecord({
        type: 'ocr',
        ocrResult: scanResult.ocrResult,
      });
    }

    router.push('/result');
  }, [scanResult, addRecord, router, resetScan]);

  const handlePermissionDenied = () => {
    Alert.alert(
      '需要相機權限 / Camera Permission Required',
      '請在設定中允許應用程式使用相機 / Please allow camera access in Settings',
      [
        { text: '取消 / Cancel', style: 'cancel' },
        { text: '返回 / Go Back', onPress: () => router.back() },
      ]
    );
  };

  const focusCenter = useCallback(async () => {
    try {
      const { width, height } = Dimensions.get('window');
      await cameraRef.current?.focus({ x: width / 2, y: height / 2 });
    } catch {
      // 部分機型 / 模式唔支援 focus，靜默忽略
    }
  }, []);

  const handleBarcodeScan = useCallback(async () => {
    if (!isCameraActive || isProcessingOCR || isBarcodeArmed) {
      return;
    }
    await focusCenter();
    armBarcode();
  }, [isCameraActive, isProcessingOCR, isBarcodeArmed, focusCenter, armBarcode]);

  const takeOCRPhoto = async () => {
    if (
      !cameraRef.current ||
      isProcessingOCR ||
      isCapturingRef.current ||
      isBarcodeArmed ||
      !isCameraActive
    ) {
      return;
    }

    isCapturingRef.current = true;
    try {
      await focusCenter();
      await new Promise((resolve) => setTimeout(resolve, 350));
      const photo = await cameraRef.current.takePhoto({
        flash: 'auto',
        enableShutterSound: false,
      });
      captureOCRShot(`file://${photo.path}`);
    } catch (error) {
      console.error('Photo capture error:', error);
      Alert.alert(
        '拍照失敗 / Capture Failed',
        '請再試一次 / Please try again'
      );
    } finally {
      isCapturingRef.current = false;
    }
  };

  const handleOCRCapture = () => {
    void takeOCRPhoto();
  };

  const handleOCRFinish = () => {
    void finishOCRSession();
  };

  const handleClearOCRSession = () => {
    clearOCRSession();
  };

  const handleTorchToggle = () => {
    setTorchOn((prev) => !prev);
  };

  const handleCancel = () => {
    stopScanning();
    router.back();
  };

  return (
    <SafeAreaView style={styles.container}>
      <CameraView
        ref={cameraRef}
        codeScanner={codeScanner}
        isActive={isCameraActive && isScanning}
        torch={torchOn ? 'on' : 'off'}
        enableTapToFocus
        onPermissionDenied={handlePermissionDenied}
      />

      {inOCRSession && (
        <View style={styles.sessionBanner}>
          <Text style={styles.sessionBannerText}>
            已影 {shotCount} 張 · 圓形包裝可繼續加影
          </Text>
          <Text style={styles.sessionBannerSubtext}>
            {shotCount} shot{shotCount > 1 ? 's' : ''} — add more for round labels
          </Text>
        </View>
      )}

      <TouchableOpacity style={styles.torchButton} onPress={handleTorchToggle}>
        <Text style={styles.torchButtonText}>{torchOn ? '🔦 ON' : '🔦 OFF'}</Text>
      </TouchableOpacity>

      <View
        style={[
          styles.controls,
          { paddingBottom: insets.bottom + TAB_BAR_HEIGHT + 16 },
        ]}
      >
        <TouchableOpacity
          style={[
            styles.barcodeButton,
            (isBarcodeArmed || isProcessingOCR || inOCRSession) &&
              styles.buttonDisabled,
          ]}
          onPress={handleBarcodeScan}
          disabled={isBarcodeArmed || isProcessingOCR || inOCRSession}
        >
          {isBarcodeArmed ? (
            <View style={styles.row}>
              <ActivityIndicator color="#fff" />
              <Text style={styles.barcodeButtonText}>
                {'  '}搜尋條碼中… / Searching…
              </Text>
            </View>
          ) : (
            <Text style={styles.barcodeButtonText}>搵條碼 / Scan Barcode</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.ocrButton,
            (isProcessingOCR || isBarcodeArmed) && styles.buttonDisabled,
          ]}
          onPress={handleOCRCapture}
          disabled={isProcessingOCR || isBarcodeArmed}
        >
          {isProcessingOCR && ocrPhase === 'mlkit' ? (
            <View style={styles.row}>
              <ActivityIndicator color="#fff" />
              <Text style={styles.ocrButtonText}>  OCR 辨識中…</Text>
            </View>
          ) : (
            <Text style={styles.ocrButtonText}>
              {inOCRSession
                ? `加影一張 (${shotCount})\nAdd Shot (${shotCount})`
                : '掃描配料表\nScan Ingredients'}
            </Text>
          )}
        </TouchableOpacity>

        {inOCRSession && (
          <>
            <TouchableOpacity
              style={[
                styles.mergeButton,
                isProcessingOCR && styles.buttonDisabled,
              ]}
              onPress={handleOCRFinish}
              disabled={isProcessingOCR || isBarcodeArmed}
            >
              {isProcessingOCR && ocrPhase === 'llm' ? (
                <View style={styles.row}>
                  <ActivityIndicator color="#fff" />
                  <Text style={styles.mergeButtonText}>
                    {'  '}合併 + 分析中… (~2–3 分鐘)
                  </Text>
                </View>
              ) : (
                <Text style={styles.mergeButtonText}>
                  完成合併 ({shotCount} 張){'\n'}Merge & Done ({shotCount})
                </Text>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.clearSessionButton}
              onPress={handleClearOCRSession}
              disabled={isProcessingOCR}
            >
              <Text style={styles.clearSessionButtonText}>
                清除重影 / Clear shots
              </Text>
            </TouchableOpacity>
          </>
        )}

        <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
          <Text style={styles.cancelButtonText}>取消 Cancel</Text>
        </TouchableOpacity>
      </View>

      {scanResult && scanResult.type !== 'error' && (
        <View style={styles.processingOverlay}>
          <Text style={styles.processingText}>
            {ocrPhase === 'llm'
              ? '合併 + 分析中… (~1 分鐘) / Merging + analyzing…'
              : '處理中... / Processing...'}
          </Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  sessionBanner: {
    position: 'absolute',
    top: 56,
    left: 16,
    right: 16,
    backgroundColor: 'rgba(0, 122, 255, 0.92)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    zIndex: 10,
  },
  sessionBannerText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  sessionBannerSubtext: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 12,
    marginTop: 2,
  },
  torchButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 20,
    zIndex: 10,
  },
  torchButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  controls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    gap: 12,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  barcodeButton: {
    backgroundColor: '#34C759',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 24,
    minWidth: 200,
    alignItems: 'center',
  },
  barcodeButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  ocrButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 24,
    minWidth: 200,
    alignItems: 'center',
  },
  ocrButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  mergeButton: {
    backgroundColor: '#5856D6',
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 24,
    minWidth: 200,
    alignItems: 'center',
  },
  mergeButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  clearSessionButton: {
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  clearSessionButtonText: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.75)',
    fontWeight: '500',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 24,
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  processingOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  processingText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
});
