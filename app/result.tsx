import React from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  SafeAreaView,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ResultCard } from '../src/components/ResultCard';
import { IngredientList } from '../src/components/IngredientList';
import { useHistoryStore } from '../src/store/historyStore';

export default function ResultScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { records } = useHistoryStore();
  
  // Get the most recent record or find by recordId if provided
  const record = params.recordId
    ? records.find((r) => r.id === params.recordId)
    : records[0];
  
  if (!record) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>找不到掃描結果{'\n'}Scan result not found</Text>
          <TouchableOpacity style={styles.button} onPress={() => router.back()}>
            <Text style={styles.buttonText}>返回 Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>← 返回</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>
          {record.type === 'barcode' ? '產品資料 Product' : 'OCR 結果 OCR Result'}
        </Text>
        <View style={{ width: 60 }} />
      </View>
      
      <View style={styles.content}>
        {record.type === 'barcode' && record.product ? (
          <ResultCard product={record.product} />
        ) : record.type === 'ocr' && record.ocrResult ? (
          <IngredientList ocrResult={record.ocrResult} />
        ) : (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>無效的掃描結果{'\n'}Invalid scan result</Text>
          </View>
        )}
      </View>
      
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/scan')}
        >
          <Text style={styles.buttonText}>再次掃描 Scan Again</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  backButton: {
    fontSize: 16,
    color: '#007AFF',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  content: {
    flex: 1,
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e5e5',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 20,
  },
});
