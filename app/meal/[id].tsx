import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { getMealById } from '../../src/data/meals';

const MEAL_ICONS = { breakfast: '🌅', lunch: '☀️', dinner: '🌙' };
const MEAL_LABELS = { breakfast: 'Frühstück', lunch: 'Mittagessen', dinner: 'Abendessen' };

export default function MealDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const meal = getMealById(id || '');

  if (!meal) {
    return <View style={styles.container}><Text style={styles.error}>Mahlzeit nicht gefunden</Text></View>;
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>← Zurück</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.typeRow}>
          <Text style={styles.typeIcon}>{MEAL_ICONS[meal.type]}</Text>
          <Text style={styles.typeText}>{MEAL_LABELS[meal.type]}</Text>
        </View>

        <Text style={styles.name}>{meal.nameDE}</Text>

        <View style={styles.nutritionGrid}>
          <View style={styles.nutritionCard}>
            <Text style={styles.nutritionValue}>{meal.calories}</Text>
            <Text style={styles.nutritionLabel}>Kalorien</Text>
          </View>
          <View style={styles.nutritionCard}>
            <Text style={styles.nutritionValue}>{meal.protein}g</Text>
            <Text style={styles.nutritionLabel}>Protein</Text>
          </View>
          <View style={styles.nutritionCard}>
            <Text style={styles.nutritionValue}>{meal.carbs}g</Text>
            <Text style={styles.nutritionLabel}>Kohlenhydrat</Text>
          </View>
          <View style={styles.nutritionCard}>
            <Text style={styles.nutritionValue}>{meal.fat}g</Text>
            <Text style={styles.nutritionLabel}>Fett</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🥗 Zutaten</Text>
          {meal.ingredients.map((ing, i) => (
            <View key={i} style={styles.ingredientRow}>
              <Text style={styles.ingredientText}>
                • {ing.amount} {ing.unit} {ing.nameDE}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👩‍🍳 Zubereitung</Text>
          {meal.instructionsDE.map((step, i) => (
            <View key={i} style={styles.stepRow}>
              <View style={styles.stepNumber}><Text style={styles.stepNumberText}>{i + 1}</Text></View>
              <Text style={styles.stepText}>{step}</Text>
            </View>
          ))}
        </View>

        <View style={styles.timeCard}>
          <Text style={styles.timeIcon}>⏱</Text>
          <Text style={styles.timeText}>Zubereitungszeit: {meal.prepTime} Minuten</Text>
        </View>
      </View>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },
  header: { padding: 24, paddingTop: 50 },
  backButton: { fontSize: 18, color: '#6B8E6B', fontWeight: '500' },
  
  content: { paddingHorizontal: 24 },
  typeRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  typeIcon: { fontSize: 32, marginRight: 10 },
  typeText: { fontSize: 18, color: '#6B8E6B', fontWeight: '600' },
  
  name: { fontSize: 30, fontWeight: '700', color: '#2D2D2D', marginBottom: 20 },
  
  nutritionGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginBottom: 24 },
  nutritionCard: { backgroundColor: '#fff', borderRadius: 14, padding: 16, alignItems: 'center', flex: 1, minWidth: '45%' },
  nutritionValue: { fontSize: 24, fontWeight: '700', color: '#6B8E6B' },
  nutritionLabel: { fontSize: 14, color: '#888', marginTop: 4 },
  
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 22, fontWeight: '600', color: '#2D2D2D', marginBottom: 16 },
  
  ingredientRow: { paddingVertical: 8 },
  ingredientText: { fontSize: 18, color: '#444', lineHeight: 26 },
  
  stepRow: { flexDirection: 'row', marginBottom: 16 },
  stepNumber: { width: 32, height: 32, borderRadius: 16, backgroundColor: '#6B8E6B', alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  stepNumberText: { fontSize: 16, fontWeight: '600', color: '#fff' },
  stepText: { flex: 1, fontSize: 18, color: '#444', lineHeight: 26 },
  
  timeCard: { backgroundColor: '#E8A87C', borderRadius: 14, padding: 18, flexDirection: 'row', alignItems: 'center' },
  timeIcon: { fontSize: 24, marginRight: 12 },
  timeText: { fontSize: 18, color: '#fff', fontWeight: '500' },
  
  error: { flex: 1, textAlign: 'center', marginTop: 100, fontSize: 20, color: '#666' },
});
