import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, Meal } from '../types';
import { getMealsForDay } from '../data/meals';

const USER_KEY = '@nutri50_user';

interface AppState {
  user: UserProfile | null;
  todayMeals: Meal[];
  isLoading: boolean;
}

type Action =
  | { type: 'SET_USER'; payload: UserProfile }
  | { type: 'SET_MEALS'; payload: Meal[] }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: AppState = {
  user: null,
  todayMeals: [],
  isLoading: true,
};

function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_MEALS':
      return { ...state, todayMeals: action.payload };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  saveUser: (user: UserProfile) => Promise<void>;
  regenerateMeals: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const userJson = await AsyncStorage.getItem(USER_KEY);
      if (userJson) {
        dispatch({ type: 'SET_USER', payload: JSON.parse(userJson) });
        // Generate meals if user exists
        dispatch({ type: 'SET_MEALS', payload: getMealsForDay() });
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  const saveUser = async (user: UserProfile) => {
    try {
      await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
      dispatch({ type: 'SET_USER', payload: user });
      // Generate meals for new user
      dispatch({ type: 'SET_MEALS', payload: getMealsForDay() });
    } catch (error) {
      console.error('Error saving user:', error);
    }
  };

  const regenerateMeals = () => {
    dispatch({ type: 'SET_MEALS', payload: getMealsForDay() });
  };

  return (
    <AppContext.Provider value={{ state, saveUser, regenerateMeals }}>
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
