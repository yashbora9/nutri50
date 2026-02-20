// Types for Nutri50+

export interface Meal {
  id: string;
  name: string;
  nameDE: string;
  type: 'breakfast' | 'lunch' | 'dinner';
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  ingredients: { name: string; nameDE: string; amount: string; unit: string }[];
  instructions: string[];
  instructionsDE: string[];
  prepTime: number;
  costEstimate: number;
}

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  weight: number;
  height: number;
  healthGoal: 'weight_loss' | 'diabetes' | 'heart' | 'general';
  hasCompletedOnboarding: boolean;
}

export const HEALTH_GOALS = [
  { value: 'weight_loss', label: 'Weight Loss', labelDE: 'Gewicht reduzieren' },
  { value: 'diabetes', label: 'Diabetes', labelDE: 'Diabetes' },
  { value: 'heart', label: 'Heart Health', labelDE: 'Herzgesundheit' },
  { value: 'general', label: 'General Wellness', labelDE: 'Allgemein fit' },
] as const;
