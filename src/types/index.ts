// Global Types for Fitness Super App

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  fitnessLevel: 'beginner' | 'intermediate' | 'advanced'
  goals: string[]
}

export interface Workout {
  id: string
  name: string
  type: 'strength' | 'cardio' | 'flexibility' | 'hiit'
  duration: number // in minutes
  calories: number
  difficulty: 'easy' | 'medium' | 'hard'
  equipment: string[]
  instructions: string[]
  createdAt: Date
}

export interface Exercise {
  id: string
  name: string
  muscleGroup: string
  sets: number
  reps: number
  weight?: number
  restTime?: number // in seconds
}

export interface NutritionEntry {
  id: string
  date: Date
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  foods: FoodItem[]
  totalCalories: number
  macros: {
    protein: number
    carbs: number
    fat: number
  }
}

export interface FoodItem {
  id: string
  name: string
  amount: number
  unit: string
  calories: number
  protein: number
  carbs: number
  fat: number
}

export interface ProgressMetric {
  id: string
  date: Date
  type: 'weight' | 'bodyFat' | 'muscleMass' | 'waist' | 'benchPress' | 'squat'
  value: number
  unit: string
}

export interface MeditationSession {
  id: string
  date: Date
  duration: number // in minutes
  type: 'meditation' | 'breathing' | 'yoga' | 'stretching'
  title: string
  description?: string
}

export interface CommunityPost {
  id: string
  author: {
    id: string
    name: string
    avatar?: string
  }
  content: string
  image?: string
  likes: number
  comments: Comment[]
  createdAt: Date
}

export interface Comment {
  id: string
  author: {
    id: string
    name: string
    avatar?: string
  }
  content: string
  createdAt: Date
}

export interface ModuleRoute {
  path: string
  name: string
  component: any
  meta?: {
    title: string
    requiresAuth?: boolean
  }
}