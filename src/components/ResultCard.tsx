import React from 'react';
import { StyleSheet, View, Text, Image, ScrollView } from 'react-native';
import { Product } from '../types/product';
import {
  formatNutriment,
  getAllergensDisplay,
  getIngredientsText,
  hasNutriments,
  isProductDataIncomplete,
  isValidNutriScore,
} from '../utils/productDisplay';

interface ResultCardProps {
  product: Product;
}

const MISSING_INGREDIENTS =
  '資料庫未有提供配料表，請撳「再次掃描」→「掃描配料表」用 OCR 補充\nIngredients not in database — tap Scan Again → Scan Ingredients for OCR';

const MISSING_ALLERGENS =
  '資料庫未有提供致敏原資料，請用 OCR 掃描包裝上嘅過敏提示\nAllergen info not in database — scan packaging with OCR';

const getNutriScoreColor = (grade: string) => {
  switch (grade.toLowerCase()) {
    case 'a':
      return '#038141';
    case 'b':
      return '#85bb2f';
    case 'c':
      return '#fecb02';
    case 'd':
      return '#ee8100';
    case 'e':
      return '#e63e11';
    default:
      return '#999';
  }
};

export const ResultCard: React.FC<ResultCardProps> = ({ product }) => {
  const ingredientsText = getIngredientsText(product);
  const allergensText = getAllergensDisplay(product);
  const showNutriScore =
    product.nutrition_grades && isValidNutriScore(product.nutrition_grades);

  return (
    <ScrollView style={styles.container}>
      {product.image_front_url && (
        <Image
          source={{ uri: product.image_front_url }}
          style={styles.image}
          resizeMode="contain"
        />
      )}

      <View style={styles.section}>
        <Text style={styles.productName}>{product.product_name}</Text>
        {product.brands && <Text style={styles.brands}>{product.brands}</Text>}
        {product.data_sources && product.data_sources.length > 0 && (
          <Text style={styles.dataSource}>
            資料來源 / Source: {product.data_sources.join(' + ')}
          </Text>
        )}
      </View>

      {showNutriScore && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nutri-Score</Text>
          <View
            style={[
              styles.nutriScore,
              {
                backgroundColor: getNutriScoreColor(product.nutrition_grades!),
              },
            ]}
          >
            <Text style={styles.nutriScoreText}>
              {product.nutrition_grades!.toUpperCase()}
            </Text>
          </View>
        </View>
      )}

      {/* 營養成分 — 永遠顯示 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          營養成分 / Nutrition Facts (per 100g)
        </Text>
        {hasNutriments(product) && product.nutriments ? (
          <View style={styles.nutrimentsList}>
            {product.nutriments.energy_100g !== undefined && (
              <NutrimentRow
                label="能量 Energy"
                value={formatNutriment(product.nutriments.energy_100g, 'kJ')}
              />
            )}
            {product.nutriments.fat_100g !== undefined && (
              <NutrimentRow
                label="脂肪 Fat"
                value={formatNutriment(product.nutriments.fat_100g, 'g')}
              />
            )}
            {product.nutriments.saturated_fat_100g !== undefined && (
              <NutrimentRow
                label="飽和脂肪 Saturated fat"
                value={formatNutriment(product.nutriments.saturated_fat_100g, 'g')}
                indent
              />
            )}
            {product.nutriments.carbohydrates_100g !== undefined && (
              <NutrimentRow
                label="碳水化合物 Carbohydrates"
                value={formatNutriment(product.nutriments.carbohydrates_100g, 'g')}
              />
            )}
            {product.nutriments.sugars_100g !== undefined && (
              <NutrimentRow
                label="糖 Sugars"
                value={formatNutriment(product.nutriments.sugars_100g, 'g')}
                indent
              />
            )}
            {product.nutriments.proteins_100g !== undefined && (
              <NutrimentRow
                label="蛋白質 Proteins"
                value={formatNutriment(product.nutriments.proteins_100g, 'g')}
              />
            )}
            {product.nutriments.salt_100g !== undefined && (
              <NutrimentRow
                label="鹽 Salt"
                value={formatNutriment(product.nutriments.salt_100g, 'g')}
              />
            )}
            {product.nutriments.sodium_100g !== undefined &&
              product.nutriments.salt_100g === undefined && (
                <NutrimentRow
                  label="鈉 Sodium"
                  value={formatNutriment(product.nutriments.sodium_100g, 'g')}
                />
              )}
          </View>
        ) : (
          <Text style={styles.missingText}>
            資料庫未有提供營養資料 / Nutrition data not available
          </Text>
        )}
      </View>

      {/* 配料表 — 永遠顯示 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>配料 / Ingredients</Text>
        {ingredientsText ? (
          <Text style={styles.ingredients}>{ingredientsText}</Text>
        ) : (
          <Text style={styles.missingText}>{MISSING_INGREDIENTS}</Text>
        )}
      </View>

      {/* 致敏原 — 永遠顯示 */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>致敏原 / Allergens</Text>
        {allergensText ? (
          <Text style={styles.allergens}>{allergensText}</Text>
        ) : (
          <Text style={styles.missingText}>{MISSING_ALLERGENS}</Text>
        )}
      </View>

      {isProductDataIncomplete(product) && (
        <View style={styles.hintSection}>
          <Text style={styles.hintText}>
            💡 亞洲產品常缺配料／過敏資料，建議用 OCR 掃描包裝蓋或側面標籤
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
  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#f5f5f5',
  },
  section: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e5e5',
  },
  hintSection: {
    padding: 16,
    backgroundColor: '#FFF9E6',
  },
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  brands: {
    fontSize: 16,
    color: '#666',
    marginBottom: 4,
  },
  dataSource: {
    fontSize: 12,
    color: '#888',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    marginBottom: 12,
  },
  nutriScore: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nutriScoreText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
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
  hintText: {
    fontSize: 13,
    color: '#666',
    lineHeight: 20,
  },
});
