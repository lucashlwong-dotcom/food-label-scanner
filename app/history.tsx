import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHistoryStore } from '../src/store/historyStore';
import { TAB_BAR_HEIGHT } from '../src/constants/layout';

export default function HistoryScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { records, removeRecord, clearHistory } = useHistoryStore();
  
  const handleClearAll = () => {
    Alert.alert(
      '清除所有記錄？ / Clear All Records?',
      '此操作無法復原 / This action cannot be undone',
      [
        { text: '取消 / Cancel', style: 'cancel' },
        {
          text: '清除 / Clear',
          style: 'destructive',
          onPress: clearHistory,
        },
      ]
    );
  };
  
  const handleDeleteRecord = (id: string) => {
    Alert.alert(
      '刪除記錄？ / Delete Record?',
      '此操作無法復原 / This action cannot be undone',
      [
        { text: '取消 / Cancel', style: 'cancel' },
        {
          text: '刪除 / Delete',
          style: 'destructive',
          onPress: () => removeRecord(id),
        },
      ]
    );
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>掃描歷史 / Scan History</Text>
        {records.length > 0 && (
          <TouchableOpacity onPress={handleClearAll}>
            <Text style={styles.clearButton}>清除全部</Text>
          </TouchableOpacity>
        )}
      </View>
      
      {records.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📋</Text>
          <Text style={styles.emptyText}>
            未有掃描記錄{'\n'}No scan history yet
          </Text>
          <TouchableOpacity
            style={styles.scanButton}
            onPress={() => router.push('/scan')}
          >
            <Text style={styles.scanButtonText}>開始掃描 Start Scanning</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={records}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.recordItem}
              onPress={() => {
                router.push({
                  pathname: '/result',
                  params: { recordId: item.id },
                });
              }}
            >
              <View style={styles.recordIcon}>
                <Text style={styles.recordIconText}>
                  {item.type === 'barcode' ? '📊' : '📝'}
                </Text>
              </View>
              <View style={styles.recordContent}>
                <Text style={styles.recordTitle}>
                  {item.product?.product_name || 'OCR 掃描結果 / OCR Result'}
                </Text>
                <Text style={styles.recordSubtitle}>
                  {item.type === 'barcode'
                    ? `條碼 Barcode: ${item.product?.code}`
                    : `文字長度 Text length: ${item.ocrResult?.text.length || 0} 字元`}
                </Text>
                <Text style={styles.recordDate}>
                  {new Date(item.timestamp).toLocaleString()}
                </Text>
              </View>
              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDeleteRecord(item.id)}
              >
                <Text style={styles.deleteButtonText}>🗑️</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
          contentContainerStyle={[
            styles.list,
            { paddingBottom: 16 + TAB_BAR_HEIGHT + insets.bottom },
          ]}
        />
      )}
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
  clearButton: {
    fontSize: 14,
    color: '#ff3b30',
    fontWeight: '600',
  },
  list: {
    padding: 16,
  },
  recordItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 12,
  },
  recordIcon: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  recordIconText: {
    fontSize: 28,
  },
  recordContent: {
    flex: 1,
  },
  recordTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  recordSubtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },
  recordDate: {
    fontSize: 12,
    color: '#999',
  },
  deleteButton: {
    padding: 8,
  },
  deleteButtonText: {
    fontSize: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 32,
  },
  scanButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 24,
  },
  scanButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
});
