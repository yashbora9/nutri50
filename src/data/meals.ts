import { Meal } from '../types';

export const MEALS: Meal[] = [
  {
    id: '1',
    name: 'Oatmeal with Apples',
    nameDE: 'Haferflocken mit Äpfeln',
    type: 'breakfast',
    calories: 320,
    protein: 10,
    carbs: 55,
    fat: 8,
    fiber: 8,
    ingredients: [
      { name: 'Rolled oats', nameDE: 'Haferflocken', amount: '80', unit: 'g' },
      { name: 'Apple', nameDE: 'Apfel', amount: '1', unit: 'medium' },
      { name: 'Milk', nameDE: 'Milch', amount: '200', unit: 'ml' },
      { name: 'Cinnamon', nameDE: 'Zimt', amount: '1', unit: 'tsp' },
    ],
    instructions: [
      'Bring milk to boil',
      'Add oats, cook 5 min',
      'Grate apple in',
      'Sprinkle cinnamon',
    ],
    instructionsDE: [
      'Milch zum Kochen bringen',
      'Haferflocken zugeben, 5 Min kochen',
      'Apfel reiben',
      'Zimt darüber',
    ],
    prepTime: 10,
    costEstimate: 1.00,
  },
  {
    id: '2',
    name: 'Whole Grain Bread with Cheese',
    nameDE: 'Vollkornbrot mit Käse',
    type: 'breakfast',
    calories: 280,
    protein: 12,
    carbs: 35,
    fat: 10,
    fiber: 5,
    ingredients: [
      { name: 'Whole grain bread', nameDE: 'Vollkornbrot', amount: '2', unit: 'slices' },
      { name: 'Cheese', nameDE: 'Käse', amount: '30', unit: 'g' },
      { name: 'Tomato', nameDE: 'Tomate', amount: '1', unit: 'small' },
    ],
    instructions: [
      'Toast bread',
      'Add cheese and tomato',
    ],
    instructionsDE: [
      'Brot toasten',
      'Käse und Tomate darauf',
    ],
    prepTime: 5,
    costEstimate: 1.50,
  },
  {
    id: '3',
    name: 'Chicken with Potatoes',
    nameDE: 'Hähnchen mit Kartoffeln',
    type: 'lunch',
    calories: 480,
    protein: 40,
    carbs: 45,
    fat: 15,
    fiber: 4,
    ingredients: [
      { name: 'Chicken breast', nameDE: 'Hähnchenbrust', amount: '150', unit: 'g' },
      { name: 'Potatoes', nameDE: 'Kartoffeln', amount: '200', unit: 'g' },
      { name: 'Carrots', nameDE: 'Karotten', amount: '100', unit: 'g' },
      { name: 'Olive oil', nameDE: 'Olivenöl', amount: '1', unit: 'tbsp' },
    ],
    instructions: [
      'Boil potatoes 20 min',
      'Grill chicken 12 min',
      'Steam carrots',
      'Serve together',
    ],
    instructionsDE: [
      'Kartoffeln 20 Min kochen',
      'Hähnchen 12 Min braten',
      'Karotten dämpfen',
      'Servieren',
    ],
    prepTime: 30,
    costEstimate: 4.00,
  },
  {
    id: '4',
    name: 'Lentil Soup',
    nameDE: 'Linsensuppe',
    type: 'lunch',
    calories: 380,
    protein: 20,
    carbs: 50,
    fat: 10,
    fiber: 12,
    ingredients: [
      { name: 'Lentils', nameDE: 'Linsen', amount: '150', unit: 'g' },
      { name: 'Carrots', nameDE: 'Karotten', amount: '100', unit: 'g' },
      { name: 'Onion', nameDE: 'Zwiebel', amount: '1', unit: 'small' },
      { name: 'Vegetable broth', nameDE: 'Gemüsebrühe', amount: '500', unit: 'ml' },
    ],
    instructions: [
      'Chop vegetables',
      'Simmer all together 25 min',
      'Season with salt and pepper',
    ],
    instructionsDE: [
      'Gemüse schneiden',
      'Alles 25 Min köcheln',
      'Mit Salz und Pfeffer würzen',
    ],
    prepTime: 30,
    costEstimate: 2.50,
  },
  {
    id: '5',
    name: 'Fish with Vegetables',
    nameDE: 'Fisch mit Gemüse',
    type: 'dinner',
    calories: 420,
    protein: 35,
    carbs: 25,
    fat: 20,
    fiber: 6,
    ingredients: [
      { name: 'Fish fillet', nameDE: 'Fischfilet', amount: '150', unit: 'g' },
      { name: 'Broccoli', nameDE: 'Brokkoli', amount: '150', unit: 'g' },
      { name: 'Zucchini', nameDE: 'Zucchini', amount: '1', unit: 'small' },
      { name: 'Lemon', nameDE: 'Zitrone', amount: '1', unit: 'slice' },
    ],
    instructions: [
      'Bake fish 15 min at 180°C',
      'Steam vegetables',
      'Add lemon',
    ],
    instructionsDE: [
      'Fisch 15 Min bei 180°C backen',
      'Gemüse dämpfen',
      'Zitrone dazu',
    ],
    prepTime: 25,
    costEstimate: 5.00,
  },
  {
    id: '6',
    name: 'Cottage Cheese with Fruit',
    nameDE: 'Topfen mit Obst',
    type: 'dinner',
    calories: 300,
    protein: 25,
    carbs: 30,
    fat: 8,
    fiber: 3,
    ingredients: [
      { name: 'Cottage cheese', nameDE: 'Topfen', amount: '200', unit: 'g' },
      { name: 'Banana', nameDE: 'Banane', amount: '1', unit: 'medium' },
      { name: 'Honey', nameDE: 'Honig', amount: '1', unit: 'tbsp' },
    ],
    instructions: [
      'Mix cottage cheese',
      'Add sliced banana',
      'Drizzle honey',
    ],
    instructionsDE: [
      'Topfen umrühren',
      'Banane in Scheiben',
      'Honig darüber',
    ],
    prepTime: 3,
    costEstimate: 2.00,
  },
];

export function getMealsForDay(): Meal[] {
  // Simple: return one of each type
  const breakfast = MEALS.find(m => m.type === 'breakfast')!;
  const lunch = MEALS.find(m => m.type === 'lunch')!;
  const dinner = MEALS.find(m => m.type === 'dinner')!;
  return [breakfast, lunch, dinner];
}

export function getMealById(id: string): Meal | undefined {
  return MEALS.find(m => m.id === id);
}
