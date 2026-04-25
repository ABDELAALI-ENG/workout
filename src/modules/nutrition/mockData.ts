import type { NutritionEntry, FoodItem } from '@/types'

export const mockFoods: FoodItem[] = [
  {
    id: 'f1',
    name: 'Chicken Breast',
    amount: 100,
    unit: 'g',
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6
  },
  {
    id: 'f2',
    name: 'Brown Rice',
    amount: 100,
    unit: 'g',
    calories: 111,
    protein: 2.6,
    carbs: 23,
    fat: 0.9
  },
  {
    id: 'f3',
    name: 'Broccoli',
    amount: 100,
    unit: 'g',
    calories: 34,
    protein: 2.8,
    carbs: 7,
    fat: 0.4
  },
  {
    id: 'f4',
    name: 'Banana',
    amount: 100,
    unit: 'g',
    calories: 89,
    protein: 1.1,
    carbs: 23,
    fat: 0.3
  },
  {
    id: 'f5',
    name: 'Greek Yogurt',
    amount: 100,
    unit: 'g',
    calories: 59,
    protein: 10,
    carbs: 3.6,
    fat: 0.4
  }
]

export const mockNutritionEntries: NutritionEntry[] = [
  {
    id: 'ne1',
    date: new Date('2024-01-15'),
    mealType: 'breakfast',
    foods: [
      mockFoods[4], // Greek Yogurt
      mockFoods[3]  // Banana
    ],
    totalCalories: 148,
    macros: {
      protein: 11.1,
      carbs: 26.6,
      fat: 0.7
    }
  },
  {
    id: 'ne2',
    date: new Date('2024-01-15'),
    mealType: 'lunch',
    foods: [
      mockFoods[0], // Chicken Breast
      mockFoods[1], // Brown Rice
      mockFoods[2]  // Broccoli
    ],
    totalCalories: 310,
    macros: {
      protein: 36.4,
      carbs: 30,
      fat: 4.9
    }
  },
  {
    id: 'ne3',
    date: new Date('2024-01-15'),
    mealType: 'dinner',
    foods: [
      mockFoods[0], // Chicken Breast
      mockFoods[2]  // Broccoli
    ],
    totalCalories: 199,
    macros: {
      protein: 33.8,
      carbs: 7,
      fat: 4
    }
  },
  {
    id: 'ne4',
    date: new Date('2024-01-16'),
    mealType: 'breakfast',
    foods: [
      mockFoods[4], // Greek Yogurt
      mockFoods[3]  // Banana
    ],
    totalCalories: 148,
    macros: {
      protein: 11.1,
      carbs: 26.6,
      fat: 0.7
    }
  }
]