import React from 'react';
import { StyleSheet, View, Text, Image, ScrollView } from 'react-native';
import { Product } from '../types/product';

interface ResultCardProps {
  product: Product;
}

export const ResultCard: React.FC<ResultCardProps> = ({ product }) => {
  const getNutriScoreColor = (grade?: string) => {
    if (!grade) return '#999';
    switch (grade.toLowerCase()) {
      case 'a': return '#038141';
      case 'b': return '#85bb2f';
      case 'c': return '#fecb02';
      case 'd': return '#ee8100';
      case 'e': return '#e63e11';
      default: return '#999';
    }
  };
  
  return (
    <ScrollView style={styles.container}>
      {/* Product image */}
      {product.image_front_url && (
        <Image
          source={{ uri: product.image_front_url }}
          style={styles.image}
          resizeMode="contain"
        />
      )}
      
      {/* Product name */}
      <View style={styles.section}>
        <Text style={styles.productName}>{product.product_name}</Text>
        {product.brands && (
          <Text style={styles.brands}>{product.brands}</Text>
        )}
      </View>
      
      {/* Nutri-Score */}
      {product.nutrition_grades && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Nutri-Score</Text>
          <View
            style={[
              styles.nutriScore,
              { backgroundColor: getNutriScoreColor(product.nutrition_grades) },
            ]}
          >
            <Text style={styles.nutriScoreText}>
              {product.nutrition_grades.toUpperCase()}
            </Text>
          </View>
        </View>
      )}
      
      {/* Nutrition facts */}
      {product.nutriments && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>營養成分 / Nutrition Facts (per 100g)</Text>
          <View style={styles.nutrimentsList}>
            {product.nutriments.energy_100g !== undefined && (
              <NutrimentRow label="能量 Energy" value={`${product.nutriments.energy_100g} kJ`} />
            )}
            {product.nutriments.fat_100g !== undefined && (
              <NutrimentRow label="脂肪 Fat" value={`${product.nutriments.fat_100g} g`} />
            )}
            {product.nutriments.saturated_fat_100g !== undefined && (
              <NutrimentRow label="飽和脂肪 Saturated fat" value={`${product.nutriments.saturated_fat_100g} g`} indent />
            )}
            {product.nutriments.carbohydrates_100g !== undefined && (
              <NutrimentRow label="碳水化合物 Carbohydrates" value={`${product.nutriments.carbohydrates_100g} g`} />
            )}
            {product.nutriments.sugars_100g !== undefined && (
              <NutrimentRow label="糖 Sugars" value={`${product.nutriments.sugars_100g} g`} indent />
            )}
            {product.nutriments.proteins_100g !== undefined && (
              <NutrimentRow label="蛋白質 Proteins" value={`${product.nutriments.proteins_100g} g`} />
            )}
            {product.nutriments.salt_100g !== undefined && (
              <NutrimentRow label="鹽 Salt" value={`${product.nutriments.salt_100g} g`} />
            )}
          </View>
        </View>
      )}
      
      {/* Ingredients */}
      {(product.ingredients_text || product.ingredients_text_zh || product.ingredients_text_en) && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>配料 / Ingredients</Text>
          <Text style={styles.ingredients}>
            {product.ingredients_text_zh || product.ingredients_text_en || product.ingredients_text}
          </Text>
        </View>
      )}
      
      {/* Allergens */}
      {product.allergens && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>致敏原 / Allergens</Text>
          <Text style={styles.allergens}>{product.allergens}</Text>
        </View>
      )}
    </ScrollView>
  );
};

const NutrimentRow: React.FC<{ label: string; value: string; indent?: boolean }> = ({
  label,
  value,
  indent = false,
}) => (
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
  productName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 8,
  },
  brands: {
    fontSize: 16,
    color: '#666',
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
  },
  nutrimentValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#000',
  },
  ingredients: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  allergens: {
    fontSize: 14,
    color: '#e63e11',
    fontWeight: '600',
  },
});
