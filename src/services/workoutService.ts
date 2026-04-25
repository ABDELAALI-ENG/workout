import ApiService from './ApiService'
import type { Workout, Exercise } from '@/types'
import { mockWorkouts, mockExercises } from '../modules/workout/mockData'

class WorkoutService extends ApiService {
  async getWorkouts(): Promise<Workout[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))
    return mockWorkouts
  }

  async getExercises(): Promise<Exercise[]> {
    await new Promise(resolve => setTimeout(resolve, 300))
    return mockExercises
  }

  async getWorkoutById(id: string): Promise<Workout | null> {
    await new Promise(resolve => setTimeout(resolve, 200))
    return mockWorkouts.find(workout => workout.id === id) || null
  }

  async createWorkout(workoutData: Partial<Workout>): Promise<Workout> {
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const newWorkout: Workout = {
      id: `workout_${Date.now()}`,
      name: workoutData.name || 'New Workout',
      type: workoutData.type || 'strength',
      duration: workoutData.duration || 30,
      calories: workoutData.calories || 200,
      difficulty: workoutData.difficulty || 'medium',
      equipment: workoutData.equipment || [],
      instructions: workoutData.instructions || [],
      createdAt: new Date()
    }
    
    return newWorkout
  }

  async updateWorkout(id: string, workoutData: Partial<Workout>): Promise<Workout> {
    await new Promise(resolve => setTimeout(resolve, 600))
    
    const index = mockWorkouts.findIndex(w => w.id === id)
    if (index !== -1) {
      mockWorkouts[index] = { ...mockWorkouts[index], ...workoutData }
      return mockWorkouts[index]
    }
    
    throw new Error('Workout not found')
  }

  async deleteWorkout(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 400))
    const index = mockWorkouts.findIndex(w => w.id === id)
    if (index !== -1) {
      mockWorkouts.splice(index, 1)
    }
  }
}

export const workoutService = new WorkoutService()