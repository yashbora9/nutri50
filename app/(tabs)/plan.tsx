import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useApp } from '../../src/context/AppContext';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function PlanScreen() {
  const router = useRouter();
  const { state, generateTodayPlan } = useApp();
  const { todayPlan, user } = state;

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.title}>Weekly Plan</Text>
        <Text style={styles.subtitle}>Your meal schedule</Text>
      </View>

      {todayPlan ? (
        <>
          <View style={styles.budgetCard}>
            <Text style={styles.budgetLabel}>Weekly Budget</Text>
            <Text style={styles.budgetValue}>${user?.budgetPerWeek || 100}</Text>
          </View>

          <View style={styles.daysContainer}>
            {DAYS.map((day, index) => (
              <TouchableOpacity 
                key={day} 
                style={[
                  styles.dayCard,
                  index === 0 && styles.dayCardActive
                ]}
                onPress={() => {
                  // Could navigate to day detail
                }}
              >
                <Text style={[styles.dayName, index === 0 && styles.dayNameActive]}>
                  {day}
                </Text>
                {index === 0 && todayPlan.meals[0] && (
                  <Text style={styles.mealPreview} numberOfLines={1}>
                    {todayPlan.meals[0].name}
                  </Text>
                )}
                {index === 0 && (
                  <View style={styles.todayBadge}>
                    <Text style={styles.todayBadgeText}>Today</Text>
                  </View>
                )}
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoIcon}>💡</Text>
            <Text style={styles.infoText}>
              Tap any day to view or swap meals. Your plan adapts to your preferences and budget.
            </Text>
          </View>
        </>
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>📅</Text>
          <Text style={styles.emptyTitle}>No weekly plan yet</Text>
          <Text style={styles.emptyText}>
            Generate your personalized weekly meal plan
          </Text>
          <TouchableOpacity style={styles.generateButton} onPress={generateTodayPlan}>
            <Text style={styles.generateButtonText}>Generate Plan</Text>
          </TouchableOpacity>
        </View>
      )}

      <View style={{ height: 100 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAF8',
  },
  header: {
    padding: 24,
    paddingTop: 60,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#2D2D2D',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
  },
  budgetCard: {
    marginHorizontal: 24,
    backgroundColor: '#E8A87C',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  budgetLabel: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.9)',
  },
  budgetValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
  },
  daysContainer: {
    padding: 24,
    gap: 12,
  },
  dayCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dayCardActive: {
    borderWidth: 2,
    borderColor: '#6B8E6B',
  },
  dayName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2D2D2D',
    width: 50,
  },
  dayNameActive: {
    color: '#6B8E6B',
  },
  mealPreview: {
    flex: 1,
    fontSize: 14,
    color: '#666',
  },
  todayBadge: {
    backgroundColor: '#6B8E6B',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  todayBadgeText: {
    fontSize: 11,
    color: '#fff',
    fontWeight: '600',
  },
  infoCard: {
    marginHorizontal: 24,
    backgroundColor: '#f0f7f0',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  emptyState: {
    alignItems: 'center',
    padding: 48,
    marginHorizontal: 24,
    backgroundColor: '#fff',
    borderRadius: 20,
    marginTop: 20,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#2D2D2D',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  generateButton: {
    backgroundColor: '#6B8E6B',
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 12,
  },
  generateButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
