import type { Workout, Exercise } from '@/types'

export const mockWorkouts: Workout[] = [
  {
    id: '1',
    name: 'Full Body Strength',
    type: 'strength',
    duration: 45,
    calories: 350,
    difficulty: 'medium',
    equipment: ['dumbbells', 'barbell'],
    instructions: [
      'Warm up for 5 minutes',
      'Complete 3 rounds of exercises',
      'Rest 90 seconds between rounds'
    ],
    createdAt: new Date('2024-01-15')
  },
  {
    id: '2',
    name: 'Morning Cardio Blast',
    type: 'cardio',
    duration: 30,
    calories: 280,
    difficulty: 'easy',
    equipment: ['treadmill'],
    instructions: [
      '5 min warm-up walk',
      '20 min interval running',
      '5 min cool down stretch'
    ],
    createdAt: new Date('2024-01-16')
  },
  {
    id: '3',
    name: 'HIIT Challenge',
    type: 'hiit',
    duration: 25,
    calories: 320,
    difficulty: 'hard',
    equipment: ['bodyweight'],
    instructions: [
      'High intensity intervals',
      '30 seconds work, 15 seconds rest',
      '4 rounds total'
    ],
    createdAt: new Date('2024-01-17')
  },
  {
    id: '4',
    name: 'Flexibility Flow',
    type: 'flexibility',
    duration: 20,
    calories: 80,
    difficulty: 'easy',
    equipment: ['yoga mat'],
    instructions: [
      'Start with gentle stretches',
      'Flow through yoga poses',
      'End with deep breathing'
    ],
    createdAt: new Date('2024-01-18')
  }
]

export const mockExercises: Exercise[] = [
  {
    id: 'e1',
    name: 'Push-ups',
    muscleGroup: 'Chest',
    sets: 3,
    reps: 12,
    weight: 0,
    restTime: 60
  },
  {
    id: 'e2',
    name: 'Squats',
    muscleGroup: 'Legs',
    sets: 4,
    reps: 10,
    weight: 50,
    restTime: 90
  },
  {
    id: 'e3',
    name: 'Plank',
    muscleGroup: 'Core',
    sets: 3,
    reps: 1,
    weight: 0,
    restTime: 45
  },
  {
    id: 'e4',
    name: 'Bicep Curls',
    muscleGroup: 'Arms',
    sets: 3,
    reps: 15,
    weight: 15,
    restTime: 60
  }
]