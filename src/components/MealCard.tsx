import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Meal } from '../types';

interface MealCardProps {
  meal: Meal;
  onPress?: () => void;
}

export function MealCard({ meal, onPress }: MealCardProps) {
  const typeEmoji = {
    breakfast: '🌅',
    lunch: '☀️',
    dinner: '🌙',
    snack: '🍎',
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.type}>{typeEmoji[meal.type]} {meal.type.toUpperCase()}</Text>
        <Text style={styles.time}>{meal.prepTime} min</Text>
      </View>
      <Text style={styles.name}>{meal.name}</Text>
      <View style={styles.macros}>
        <View style={styles.macro}>
          <Text style={styles.macroValue}>{meal.calories}</Text>
          <Text style={styles.macroLabel}>cal</Text>
        </View>
        <View style={styles.macro}>
          <Text style={styles.macroValue}>{meal.protein}g</Text>
          <Text style={styles.macroLabel}>protein</Text>
        </View>
        <View style={styles.macro}>
          <Text style={styles.macroValue}>${meal.costEstimate.toFixed(2)}</Text>
          <Text style={styles.macroLabel}>est.</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  type: {
    fontSize: 12,
    color: '#6B8E6B',
    fontWeight: '600',
  },
  time: {
    fontSize: 12,
    color: '#888',
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    color: '#2D2D2D',
    marginBottom: 12,
  },
  macros: {
    flexDirection: 'row',
    gap: 16,
  },
  macro: {
    alignItems: 'center',
  },
  macroValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D2D2D',
  },
  macroLabel: {
    fontSize: 11,
    color: '#888',
  },
});
