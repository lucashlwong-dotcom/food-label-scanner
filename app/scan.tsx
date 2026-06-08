import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { CameraView } from '../src/components/CameraView';
import { useScanner } from '../src/hooks/useScanner';
import { useHistoryStore } from '../src/store/historyStore';

export default function ScanScreen() {
  const router = useRouter();
  const { addRecord } = useHistoryStore();
  const {
    frameProcessor,
    scanResult,
    isScanning,
    startScanning,
    stopScanning,
    resetScan,
  } = useScanner({
    enableBarcode: true,
    enableOCR: true,
    ocrLanguages: ['chinese', 'latin'],
  });
  
  const [isCameraActive, setIsCameraActive] = useState(true);
  
  useEffect(() => {
    startScanning();
    return () => {
      stopScanning();
    };
  }, [startScanning, stopScanning]);
  
  useEffect(() => {
    if (scanResult) {
      // Stop camera to save battery
      setIsCameraActive(false);
      
      // Save to history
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
      } else if (scanResult.type === 'error') {
        Alert.alert('掃描失敗 / Scan Failed', scanResult.message);
        setIsCameraActive(true);
        resetScan();
        return;
      }
      
      // Navigate to result screen
      router.push('/result');
    }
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
  
  const handleCancel = () => {
    stopScanning();
    router.back();
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <CameraView
        frameProcessor={frameProcessor}
        isActive={isCameraActive && isScanning}
        onPermissionDenied={handlePermissionDenied}
      />
      
      <View style={styles.controls}>
        <TouchableOpacity style={styles.cancelButton} onPress={handleCancel}>
          <Text style={styles.cancelButtonText}>取消 Cancel</Text>
        </TouchableOpacity>
      </View>
      
      {scanResult && (
        <View style={styles.processingOverlay}>
          <Text style={styles.processingText}>處理中... / Processing...</Text>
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
  controls: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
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
    ...StyleSheet.absoluteFillObject,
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
