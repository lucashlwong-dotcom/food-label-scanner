import React, { useState } from 'react';
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { OCRResult } from '../types/product';
import { formatNutriment } from '../utils/productDisplay';

interface OCRResultCardProps {
  ocrResult: OCRResult;
}

const MISSING_INGREDIENTS =
  '未能辨識配料表，請再影一次 / Could not read ingredients — try again';

const MISSING_ALLERGENS =
  '未能辨識致敏原資料 / Allergen info not detected';

export const OCRResultCard: React.FC<OCRResultCardProps> = ({ ocrResult }) => {
  const [showRawOcr, setShowRawOcr] = useState(false);
  const llm = ocrResult.llmCorrection;
  const structured = llm?.structured;
  const nutrition = structured?.nutrition;

  const ingredientsText =
    structured?.ingredients?.trim() || ocrResult.text.trim() || null;

  const allergensParts: string[] = [];
  if (structured?.allergens?.trim()) {
    allergensParts.push(structured.allergens.trim());
  }
  if (structured?.traces?.trim()) {
    allergensParts.push(`可能含 / May contain: ${structured.traces.trim()}`);
  }
  const allergensText =
    allergensParts.length > 0 ? allergensParts.join('\n') : null;

  const hasNutrition =
    nutrition &&
    Object.values(nutrition).some((v) => v !== undefined && v !== null);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        {structured?.product_name?.trim() ? (
          <Text style={styles.productName}>{structured.product_name.trim()}</Text>
        ) : (
          <Text style={styles.productName}>OCR 掃描結果 / OCR Scan</Text>
        )}
        <Text style={styles.subtitle}>
          {new Date(ocrResult.timestamp).toLocaleString()}
        </Text>
        {ocrResult.serverAnalysisSkipped && (
          <View style={styles.serverSkipBanner}>
            <Text style={styles.serverSkipText}>
              ⚠ Windows 分析伺服器連唔到（192.168.8.121:8084），只用咗手機 ML
              Kit。請確認 iPhone 同 Windows 喺同一 WiFi，Safari 開
              http://192.168.8.121:8084/health 應見到 ok。
              {'\n'}
              Windows server unreachable — only on-device ML Kit was used. Same
              WiFi required; test /health in Safari.
            </Text>
          </View>
        )}
        {llm ? (
          <View style={styles.llmBadge}>
            <Text style={styles.llmBadgeText}>
              ✓ 本地 LLM 校正 / Local LLM ({llm.source})
            </Text>
          </View>
        ) : (
          <View style={styles.mlKitBadge}>
            <Text style={styles.mlKitBadgeText}>
              ML Kit OCR（未經 LLM 校正 / no LLM correction）
            </Text>
          </View>
        )}
        {ocrResult.mergedFromShots != null && ocrResult.mergedFromShots > 1 && (
          <View style={styles.mergeBadge}>
            <Text style={styles.mergeBadgeText}>
              合併 {ocrResult.mergedFromShots} 張相片 / Merged from{' '}
              {ocrResult.mergedFromShots} shots
            </Text>
          </View>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          營養成分 / Nutrition Facts (per 100g)
        </Text>
        {hasNutrition && nutrition ? (
          <View style={styles.nutrimentsList}>
            {nutrition.energy_100g != null && (
              <NutrimentRow
                label="能量 Energy"
                value={formatNutriment(nutrition.energy_100g, 'kJ')}
              />
            )}
            {nutrition.fat_100g != null && (
              <NutrimentRow
                label="脂肪 Fat"
                value={formatNutriment(nutrition.fat_100g, 'g')}
              />
            )}
            {nutrition.saturated_fat_100g != null && (
              <NutrimentRow
                label="飽和脂肪 Saturated fat"
                value={formatNutriment(nutrition.saturated_fat_100g, 'g')}
                indent
              />
            )}
            {nutrition.carbohydrates_100g != null && (
              <NutrimentRow
                label="碳水化合物 Carbohydrates"
                value={formatNutriment(nutrition.carbohydrates_100g, 'g')}
              />
            )}
            {nutrition.sugars_100g != null && (
              <NutrimentRow
                label="糖 Sugars"
                value={formatNutriment(nutrition.sugars_100g, 'g')}
                indent
              />
            )}
            {nutrition.proteins_100g != null && (
              <NutrimentRow
                label="蛋白質 Proteins"
                value={formatNutriment(nutrition.proteins_100g, 'g')}
              />
            )}
            {nutrition.salt_100g != null && (
              <NutrimentRow
                label="鹽 Salt"
                value={formatNutriment(nutrition.salt_100g, 'g')}
              />
            )}
            {nutrition.sodium_100g != null && nutrition.salt_100g == null && (
              <NutrimentRow
                label="鈉 Sodium"
                value={formatNutriment(nutrition.sodium_100g, 'g')}
              />
            )}
          </View>
        ) : (
          <Text style={styles.missingText}>
            標籤未有營養資料 / Nutrition data not on label
          </Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>配料 / Ingredients</Text>
        {ingredientsText ? (
          <Text style={styles.ingredients}>{ingredientsText}</Text>
        ) : (
          <Text style={styles.missingText}>{MISSING_INGREDIENTS}</Text>
        )}
      </View>

      {structured?.ingredient_explanations &&
        structured.ingredient_explanations.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>成分解釋 / Ingredient Notes</Text>
            <View style={styles.explanationsList}>
              {structured.ingredient_explanations.map((item, idx) => (
                <View key={idx} style={styles.explanationRow}>
                  <Text style={styles.explanationName}>{item.name}</Text>
                  <Text style={styles.explanationText}>— {item.explanation}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>致敏原 / Allergens</Text>
        {allergensText ? (
          <Text style={styles.allergens}>{allergensText}</Text>
        ) : (
          <Text style={styles.missingText}>{MISSING_ALLERGENS}</Text>
        )}
      </View>

      <View style={styles.section}>
        <TouchableOpacity onPress={() => setShowRawOcr((v) => !v)}>
          <Text style={styles.toggleRaw}>
            {showRawOcr ? '▼ 收起 OCR 原文' : '▶ 顯示 OCR 原文 / Show raw OCR'}
          </Text>
        </TouchableOpacity>
        {showRawOcr && (
          <View style={styles.textBox}>
            <Text style={styles.rawText}>{ocrResult.text}</Text>
          </View>
        )}
      </View>

      {!llm && (
        <View style={styles.hintSection}>
          <Text style={styles.hintText}>
            💡 本地 LLM 校正失敗（請確認 iPhone 同 win-train 喺同一 WiFi，Ollama 已開）
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

const NutrimentRow: React.FC<{
  label: string;
  value: string;
  indent?: boolean;
}> = ({ label, value, indent = false }) => (
  <View style={[styles.nutrimentRow, indent && styles.nutrimentRowIndent]}>
    <Text style={styles.nutrimentLabel}>{label}</Text>
    <Text style={styles.nutrimentValue}>{value}</Text>
  </View>
);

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
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  llmBadge: {
    backgroundColor: '#E8F5E9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  llmBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#2E7D32',
  },
  mlKitBadge: {
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  mlKitBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#E65100',
  },
  mergeBadge: {
    backgroundColor: '#EDE7F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  mergeBadgeText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#4527A0',
  },
  serverSkipBanner: {
    backgroundColor: '#FFEBEE',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#C62828',
  },
  serverSkipText: {
    fontSize: 13,
    color: '#B71C1C',
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 12,
  },
  nutrimentsList: {
    gap: 8,
  },
  nutrimentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  nutrimentRowIndent: {
    paddingLeft: 16,
  },
  nutrimentLabel: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  nutrimentValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000',
  },
  ingredients: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
  },
  allergens: {
    fontSize: 14,
    color: '#e63e11',
    fontWeight: '600',
    lineHeight: 22,
  },
  missingText: {
    fontSize: 14,
    color: '#888',
    lineHeight: 22,
    fontStyle: 'italic',
  },
  explanationsList: {
    gap: 10,
  },
  explanationRow: {
    paddingVertical: 4,
  },
  explanationName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#007AFF',
    marginBottom: 2,
  },
  explanationText: {
    fontSize: 13,
    color: '#555',
    lineHeight: 19,
  },
  toggleRaw: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
    marginBottom: 8,
  },
  textBox: {
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
  },
  rawText: {
    fontSize: 13,
    color: '#333',
    lineHeight: 20,
  },
  hintSection: {
    padding: 16,
    backgroundColor: '#FFF9E6',
  },
  hintText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
});
