import React from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useHistoryStore } from '../src/store/historyStore';
import { APP_VERSION } from '../src/constants/version';
import { TAB_BAR_HEIGHT } from '../src/constants/layout';

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { getRecentRecords } = useHistoryStore();
  const recentRecords = getRecentRecords(5);
  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Food Label Scanner</Text>
        <Text style={styles.subtitle}>食品標籤掃描器 v{APP_VERSION}</Text>
      </View>
      
      <View
        style={[
          styles.content,
          { paddingBottom: 20 + TAB_BAR_HEIGHT + insets.bottom },
        ]}
      >
        <TouchableOpacity
          style={styles.scanButton}
          onPress={() => router.push('/scan')}
        >
          <Text style={styles.scanButtonIcon}>📷</Text>
          <Text style={styles.scanButtonText}>開始掃描{'\n'}Start Scanning</Text>
        </TouchableOpacity>
        
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>最近掃描 / Recent Scans</Text>
          
          {recentRecords.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>未有掃描記錄{'\n'}No scan history yet</Text>
            </View>
          ) : (
            <FlatList
              data={recentRecords}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.recordItem}
                  onPress={() => {
                    // Navigate to result with record data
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
                      {item.product?.product_name || 'OCR 掃描結果'}
                    </Text>
                    <Text style={styles.recordDate}>
                      {new Date(item.timestamp).toLocaleString()}
                    </Text>
                  </View>
                </TouchableOpacity>
              )}
            />
          )}
        </View>
        
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            雙通道掃描：條碼查詢 + OCR 配料表{'\n'}
            Dual-channel: Barcode + OCR Ingredients
          </Text>
        </View>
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
    padding: 20,
    backgroundColor: '#007AFF',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  scanButton: {
    backgroundColor: '#007AFF',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  scanButtonIcon: {
    fontSize: 48,
    marginBottom: 12,
  },
  scanButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  section: {
    flex: 1,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 12,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  recordItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
    marginBottom: 8,
  },
  recordIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  recordIconText: {
    fontSize: 24,
  },
  recordContent: {
    flex: 1,
  },
  recordTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000',
    marginBottom: 4,
  },
  recordDate: {
    fontSize: 12,
    color: '#666',
  },
  footer: {
    paddingTop: 16,
    alignItems: 'center',
  },
  footerText: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
});
