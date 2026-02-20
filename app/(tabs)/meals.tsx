import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { MEALS } from '../../src/data/meals';

const MEAL_ICONS = { breakfast: '🌅', lunch: '☀️', dinner: '🌙' };
const MEAL_LABELS = { breakfast: 'Frühstück', lunch: 'Mittagessen', dinner: 'Abendessen' };

export default function MealsScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Alle Mahlzeiten</Text>
        <Text style={styles.subtitle}>Wählen Sie eine aus</Text>
      </View>

      <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
        {MEALS.map((meal) => (
          <TouchableOpacity
            key={meal.id}
            style={styles.mealCard}
            onPress={() => router.push(`/meal/${meal.id}`)}
            activeOpacity={0.7}
          >
            <View style={styles.mealRow}>
              <Text style={styles.mealIcon}>{MEAL_ICONS[meal.type]}</Text>
              <View style={styles.mealInfo}>
                <Text style={styles.mealType}>{MEAL_LABELS[meal.type]}</Text>
                <Text style={styles.mealName}>{meal.nameDE}</Text>
              </View>
              <View style={styles.mealRight}>
                <Text style={styles.mealCalories}>{meal.calories}</Text>
                <Text style={styles.mealCalLabel}>kcal</Text>
              </View>
            </View>
            <View style={styles.mealMeta}>
              <Text style={styles.metaText}>⏱ {meal.prepTime} Min</Text>
              <Text style={styles.metaText}>🍖 {meal.protein}g Protein</Text>
            </View>
          </TouchableOpacity>
        ))}
        <View style={{ height: 40 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },
  header: { padding: 24, paddingTop: 60 },
  title: { fontSize: 28, fontWeight: '700', color: '#2D2D2D' },
  subtitle: { fontSize: 18, color: '#666', marginTop: 4 },
  
  list: { flex: 1, paddingHorizontal: 24 },
  mealCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  mealRow: { flexDirection: 'row', alignItems: 'center' },
  mealIcon: { fontSize: 32, marginRight: 14 },
  mealInfo: { flex: 1 },
  mealType: { fontSize: 14, color: '#6B8E6B', fontWeight: '600' },
  mealName: { fontSize: 20, fontWeight: '600', color: '#2D2D2D', marginTop: 2 },
  mealRight: { alignItems: 'flex-end' },
  mealCalories: { fontSize: 24, fontWeight: '700', color: '#E8A87C' },
  mealCalLabel: { fontSize: 14, color: '#999' },
  
  mealMeta: { flexDirection: 'row', gap: 16, marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: '#f0f0f0' },
  metaText: { fontSize: 14, color: '#666' },
});
