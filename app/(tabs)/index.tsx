import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../../src/context/AppContext';

const MEAL_ICONS = { breakfast: '🌅', lunch: '☀️', dinner: '🌙' };
const MEAL_LABELS = { breakfast: 'Frühstück', lunch: 'Mittagessen', dinner: 'Abendessen' };

export default function HomeScreen() {
  const router = useRouter();
  const { state, regenerateMeals } = useApp();
  const { user, todayMeals, isLoading } = state;

  if (isLoading) {
    return <View style={styles.container}><Text style={styles.loading}>Laden...</Text></View>;
  }

  if (!user?.hasCompletedOnboarding) {
    router.replace('/onboarding');
    return null;
  }

  const totalCalories = todayMeals.reduce((sum, m) => sum + m.calories, 0);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Guten Tag,</Text>
        <Text style={styles.name}>{user.name}!</Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Heute gesamt</Text>
        <Text style={styles.summaryCalories}>{totalCalories} kcal</Text>
        <Text style={styles.summaryHint}>3 Mahlzeiten</Text>
      </View>

      <View style={styles.mealsSection}>
        {todayMeals.map((meal, index) => (
          <TouchableOpacity
            key={meal.id}
            style={styles.mealCard}
            onPress={() => router.push(`/meal/${meal.id}`)}
            activeOpacity={0.7}
          >
            <View style={styles.mealHeader}>
              <Text style={styles.mealIcon}>{MEAL_ICONS[meal.type]}</Text>
              <Text style={styles.mealType}>{MEAL_LABELS[meal.type]}</Text>
              <Text style={styles.mealTime}>{meal.prepTime} Min</Text>
            </View>
            <Text style={styles.mealName}>{meal.nameDE}</Text>
            <Text style={styles.mealCalories}>{meal.calories} kcal</Text>
            <View style={styles.mealDetails}>
              <Text style={styles.detailText}>🍖 {meal.protein}g Protein</Text>
              <Text style={styles.detailText}>🥕 {meal.fiber}g Ballaststoffe</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.refreshButton} onPress={regenerateMeals}>
        <Text style={styles.refreshText}>⟳ Neue Mahlzeiten</Text>
      </TouchableOpacity>

      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },
  header: { padding: 24, paddingTop: 60 },
  greeting: { fontSize: 20, color: '#666' },
  name: { fontSize: 32, fontWeight: '700', color: '#2D2D2D' },
  loading: { flex: 1, textAlign: 'center', marginTop: 100, fontSize: 20, color: '#666' },
  
  summaryCard: {
    margin: 24,
    marginTop: 0,
    backgroundColor: '#6B8E6B',
    borderRadius: 20,
    padding: 24,
  },
  summaryLabel: { fontSize: 18, color: 'rgba(255,255,255,0.8)' },
  summaryCalories: { fontSize: 48, fontWeight: '700', color: '#fff', marginVertical: 8 },
  summaryHint: { fontSize: 16, color: 'rgba(255,255,255,0.8)' },

  mealsSection: { paddingHorizontal: 24 },
  mealCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  mealHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  mealIcon: { fontSize: 28, marginRight: 8 },
  mealType: { fontSize: 18, fontWeight: '600', color: '#6B8E6B', flex: 1 },
  mealTime: { fontSize: 16, color: '#999' },
  mealName: { fontSize: 24, fontWeight: '700', color: '#2D2D2D', marginBottom: 8 },
  mealCalories: { fontSize: 22, fontWeight: '600', color: '#E8A87C', marginBottom: 12 },
  mealDetails: { flexDirection: 'row', gap: 16 },
  detailText: { fontSize: 15, color: '#666' },

  refreshButton: {
    marginHorizontal: 24,
    marginTop: 8,
    padding: 18,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#6B8E6B',
    alignItems: 'center',
  },
  refreshText: { fontSize: 18, fontWeight: '600', color: '#6B8E6B' },
});
