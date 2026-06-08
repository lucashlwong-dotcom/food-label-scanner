import React from 'react';
import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { OCRResult } from '../types/product';

interface IngredientListProps {
  ocrResult: OCRResult;
}

export const IngredientList: React.FC<IngredientListProps> = ({ ocrResult }) => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.title}>OCR 辨識結果 / OCR Result</Text>
        <Text style={styles.subtitle}>
          {new Date(ocrResult.timestamp).toLocaleString()}
        </Text>
      </View>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>辨識文字 / Recognized Text</Text>
        <View style={styles.textBox}>
          <Text style={styles.text}>{ocrResult.text}</Text>
        </View>
      </View>
      
      {ocrResult.blocks.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>
            文字區塊 / Text Blocks ({ocrResult.blocks.length})
          </Text>
          {ocrResult.blocks.map((block, index) => (
            <View key={index} style={styles.block}>
              <Text style={styles.blockIndex}>Block {index + 1}</Text>
              <Text style={styles.blockText}>{block.text}</Text>
            </View>
          ))}
        </View>
      )}
      
      <View style={styles.section}>
        <Text style={styles.note}>
          ⚠️ 注意：OCR 結果未經校正，可能含有錯誤。{'\n'}
          Note: OCR results are unverified and may contain errors.
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 12,
  },
  textBox: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
  },
  text: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  block: {
    backgroundColor: '#f9f9f9',
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
  },
  blockIndex: {
    fontSize: 12,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 4,
  },
  blockText: {
    fontSize: 14,
    color: '#333',
  },
  note: {
    fontSize: 12,
    color: '#ff9500',
    lineHeight: 18,
  },
});
