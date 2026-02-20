// Types for Nutri50+

export interface Medication {
  id: string;
  name: string;
  category: string;
  interactions: string[];
}

export interface Ingredient {
  name: string;
  amount: string;
  unit: string;
}

export interface Meal {
  id: string;
  name: string;
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: Ingredient[];
  instructions: string[];
  prepTime: number;
  costEstimate: number;
  tags: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  age: number;
  weight: number;
  height: number;
  gender: 'male' | 'female' | 'other';
  healthGoals: string[];
  medications: Medication[];
  dietaryRestrictions: string[];
  budgetPerWeek: number;
  cookingSkill: 'beginner' | 'intermediate' | 'experienced';
  cookingTime: 15 | 30 | 45 | 999;
  hasCompletedOnboarding: boolean;
}

export interface DailyPlan {
  date: string;
  meals: Meal[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
}

export const HEALTH_GOALS = [
  'Weight Loss',
  'Weight Gain',
  'Diabetes Management',
  'Heart Health',
  'General Wellness',
  'Muscle Maintenance',
  'Digestive Health',
  'Bone Health',
];

export const DIETARY_RESTRICTIONS = [
  'Vegetarian',
  'Vegan',
  'Gluten-Free',
  'Dairy-Free',
  'Low Sodium',
  'Low Sugar',
  'Keto',
  'Mediterranean',
];

export const COOKING_SKILLS = [
  { label: 'Beginner', description: 'Simple recipes, basic techniques' },
  { label: 'Intermediate', description: 'Comfortable in the kitchen' },
  { label: 'Experienced', description: 'Complex recipes, advanced techniques' },
] as const;

export const COOKING_TIMES = [
  { value: 15, label: '15 minutes' },
  { value: 30, label: '30 minutes' },
  { value: 45, label: '45 minutes' },
  { value: 999, label: 'No limit' },
] as const;

export const BUDGET_RANGES = [
  { value: 50, label: '$50/week' },
  { value: 75, label: '$75/week' },
  { value: 100, label: '$100/week' },
  { value: 125, label: '$125/week' },
  { value: 150, label: '$150/week' },
] as const;
