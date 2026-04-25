import { defineStore } from 'pinia'
import type { Workout, Exercise } from '@/types'
import { workoutService } from '@/services/workoutService'

interface WorkoutState {
  workouts: Workout[]
  currentWorkout: Workout | null
  exercises: Exercise[]
  loading: boolean
  error: string | null
}

export const useWorkoutStore = defineStore('workout', {
  state: (): WorkoutState => ({
    workouts: [],
    currentWorkout: null,
    exercises: [],
    loading: false,
    error: null
  }),

  getters: {
    favoriteWorkouts: (state) => state.workouts.filter(w => w.type === 'strength'),
    quickWorkouts: (state) => state.workouts.filter(w => w.duration <= 30),
    workoutById: (state) => (id: string) => state.workouts.find(w => w.id === id)
  },

  actions: {
    async fetchWorkouts() {
      this.loading = true
      this.error = null
      try {
        const workouts = await workoutService.getWorkouts()
        this.workouts = workouts
      } catch (error) {
        this.error = 'Failed to fetch workouts'
        console.error(error)
      } finally {
        this.loading = false
      }
    },

    async fetchExercises() {
      this.loading = true
      try {
        const exercises = await workoutService.getExercises()
        this.exercises = exercises
      } catch (error) {
        this.error = 'Failed to fetch exercises'
        console.error(error)
      } finally {
        this.loading = false
      }
    },

    setCurrentWorkout(workout: Workout) {
      this.currentWorkout = workout
    },

    clearCurrentWorkout() {
      this.currentWorkout = null
    },

    async createWorkout(workoutData: Partial<Workout>) {
      this.loading = true
      try {
        const newWorkout = await workoutService.createWorkout(workoutData)
        this.workouts.push(newWorkout)
        return newWorkout
      } catch (error) {
        this.error = 'Failed to create workout'
        throw error
      } finally {
        this.loading = false
      }
    },

    async startWorkout(workoutId: string) {
      try {
        const workout = this.workoutById(workoutId)
        if (workout) {
          this.setCurrentWorkout(workout)
          // Start timer logic would go here
        }
      } catch (error) {
        this.error = 'Failed to start workout'
        console.error(error)
      }
    }
  }
})