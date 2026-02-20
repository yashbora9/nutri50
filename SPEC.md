# Nutri50+ - Specification Document

## 1. Project Overview

**Project Name:** Nutri50+
**Type:** Mobile Application (React Native / Expo)
**Core Functionality:** Personalized nutrition app for adults 50-65, factoring in medications, budget, and simple cooking
**Target Users:** Adults 50-65 managing weight, chronic conditions, or seeking better nutrition

---

## 2. USP (Unique Selling Proposition)

- **Medication-aware nutrition** — Warns about drug-nutrient interactions (first app to do this simply)
- **Budget-conscious** — Meal plans that fit $50-150/week grocery budgets
- **Simple, realistic meals** — No 15-ingredient gourmet recipes; practical home cooking
- **Biological age focus** — Recommendations based on health goals, not just calories

---

## 3. Target Audience

- **Primary:** Adults 50-65
- **Secondary:** Caregivers shopping for elderly parents
- **Pain points:** Generic calorie counters don't account for medications, complex recipes, or tight budgets

---

## 4. Core Features (MVP)

### 4.1 Onboarding (Health Profile)
- Basic info: name, age, weight, height, gender
- Health goals: weight loss, diabetes management, heart health, general wellness
- Current medications (list with search)
- Dietary restrictions: vegetarian, vegan, gluten-free, dairy-free, etc.
- Weekly grocery budget
- Cooking skill level: beginner, intermediate, experienced
- Time available for cooking: 15min, 30min, 45min+, no limit

### 4.2 Dashboard
- Today's meal plan (breakfast, lunch, dinner, snacks)
- Daily calorie/macro summary
- Water intake tracker
- Quick access to meal details

### 4.3 Meal Suggestions
- Personalized based on profile
- Accounts for:
  - Medication interactions
  - Calorie/macro goals
  - Budget
  - Cooking time constraints
  - Dietary restrictions
- Recipe view with:
  - Ingredients
  - Step-by-step instructions
  - Prep time
  - Cost estimate
  - Nutritional info

### 4.4 Weekly Meal Plan
- 7-day rotating plan
- Auto-generates based on preferences
- Manual override: swap any meal
- Shopping list generation (aggregated)

### 4.5 Settings & Profile
- Edit health profile
- Adjust goals
- View/edit dietary preferences

---

## 5. Technical Stack

- **Framework:** Expo (React Native)
- **Language:** TypeScript
- **State Management:** React Context + useReducer
- **Navigation:** Expo Router
- **Styling:** NativeWind (Tailwind CSS)
- **Data:** Local storage (AsyncStorage) for MVP
- **AI Integration:** OpenAI API for meal generation (future)

---

## 6. UI/UX Direction

- **Visual Style:** Clean, accessible, warm — not clinical
- **Color Palette:**
  - Primary: Sage green (#6B8E6B) — health, nature
  - Secondary: Warm orange (#E8A87C) — energy, appetite
  - Background: Off-white (#FAFAF8)
  - Text: Dark charcoal (#2D2D2D)
- **Typography:** Large, readable fonts (accessibility for 50+)
- **Layout:** Bottom tab navigation (4 tabs max)
- **Accessibility:** High contrast, large touch targets, voice-over support

---

## 7. Data Models

### User Profile
```typescript
{
  id: string;
  name: string;
  age: number;
  weight: number; // kg
  height: number; // cm
  gender: 'male' | 'female' | 'other';
  healthGoals: string[];
  medications: Medication[];
  dietaryRestrictions: string[];
  budgetPerWeek: number;
  cookingSkill: 'beginner' | 'intermediate' | 'experienced';
  cookingTime: 15 | 30 | 45 | 999; // minutes
}
```

### Medication
```typescript
{
  name: string;
  category: string;
  interactions: string[]; // nutrient warnings
}
```

### Meal
```typescript
{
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
```

---

## 8. MVP Scope (Out of Scope)

- User authentication
- Social features
- Barcode scanning
- AI chat assistant
- Wearable integration
- Cloud sync
- Push notifications

---

## 9. Success Metrics

- Users complete onboarding
- Users view 3+ meals per week
- Users generate shopping list
- High rating for simplicity

---

_Last updated: 2026-02-20_
