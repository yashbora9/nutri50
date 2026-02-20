import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, Meal, DailyPlan } from '../types';
import { SAMPLE_MEALS } from '../data/meals';

const STORAGE_KEY = '@nutri50_profile';
const PLAN_KEY = '@nutri50_plan';

interface AppState {
  user: UserProfile | null;
  todayPlan: DailyPlan | null;
  isLoading: boolean;
}

type Action =
  | { type: 'SET_USER'; payload: UserProfile }
  | { type: 'UPDATE_USER'; payload: Partial<UserProfile> }
  | { type: 'SET_TODAY_PLAN'; payload: DailyPlan }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'CLEAR_DATA' };

const initialState: AppState = {
  user: null,
  todayPlan: null,
  isLoading: true,
};

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'UPDATE_USER':
      return { ...state, user: state.user ? { ...state.user, ...action.payload } : null };
    case 'SET_TODAY_PLAN':
      return { ...state, todayPlan: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    case 'CLEAR_DATA':
      return { ...initialState, isLoading: false };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  saveUser: (user: UserProfile) => Promise<void>;
  updateUser: (updates: Partial<UserProfile>) => Promise<void>;
  generateTodayPlan: () => void;
  clearAllData: () => Promise<void>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [userJson, planJson] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEY),
        AsyncStorage.getItem(PLAN_KEY),
      ]);

      if (userJson) {
        dispatch({ type: 'SET_USER', payload: JSON.parse(userJson) });
      }
      if (planJson) {
        dispatch({ type: 'SET_TODAY_PLAN', payload: JSON.parse(planJson) });
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const saveUser = async (user: UserProfile) => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      dispatch({ type: 'SET_USER', payload: user });
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const updateUser = async (updates: Partial<UserProfile>) => {
    if (!state.user) return;
    const updatedUser = { ...state.user, ...updates };
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
      dispatch({ type: 'UPDATE_USER', payload: updates });
    } catch (error) {
      console.error('Error updating user:', error);
    }
  };

  const generateTodayPlan = () => {
    // Simple MVP: just pick 3 meals from sample data
    const breakfast = SAMPLE_MEALS.find(m => m.type === 'breakfast')!;
    const lunch = SAMPLE_MEALS.find(m => m.type === 'lunch')!;
    const dinner = SAMPLE_MEALS.find(m => m.type === 'dinner')!;
    const snack = SAMPLE_MEALS.find(m => m.type === 'snack');

    const meals = [breakfast, lunch, dinner];
    if (snack) meals.push(snack);

    const plan: DailyPlan = {
      date: new Date().toISOString().split('T')[0],
      meals,
      totalCalories: meals.reduce((sum, m) => sum + m.calories, 0),
      totalProtein: meals.reduce((sum, m) => sum + m.protein, 0),
      totalCarbs: meals.reduce((sum, m) => sum + m.carbs, 0),
      totalFat: meals.reduce((sum, m) => sum + m.fat, 0),
    };

    dispatch({ type: 'SET_TODAY_PLAN', payload: plan });
    AsyncStorage.setItem(PLAN_KEY, JSON.stringify(plan));
  };

  const clearAllData = async () => {
    try {
      await AsyncStorage.multiRemove([STORAGE_KEY, PLAN_KEY]);
      dispatch({ type: 'CLEAR_DATA' });
    } catch (error) {
      console.error('Error clearing data:', error);
    }
  };

  return (
    <AppContext.Provider value={{ state, saveUser, updateUser, generateTodayPlan, clearAllData }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
