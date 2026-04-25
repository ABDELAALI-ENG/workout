<script setup lang="ts">
import { computed } from 'vue'
import { useWorkoutStore } from '../store'

const workoutStore = useWorkoutStore()

const stats = computed(() => {
  const totalWorkouts = workoutStore.workouts.length
  const totalDuration = workoutStore.workouts.reduce((sum, workout) => sum + workout.duration, 0)
  const totalCalories = workoutStore.workouts.reduce((sum, workout) => sum + workout.calories, 0)
  
  const typeCounts = workoutStore.workouts.reduce((acc, workout) => {
    acc[workout.type] = (acc[workout.type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  return {
    totalWorkouts,
    totalDuration,
    totalCalories,
    strengthCount: typeCounts.strength || 0,
    cardioCount: typeCounts.cardio || 0,
    hiitCount: typeCounts.hiit || 0,
    flexibilityCount: typeCounts.flexibility || 0
  }
})

const formatHours = (minutes: number) => {
  const hours = Math.floor(minutes / 60)
  return `${hours}h ${minutes % 60}m`
}
</script>

<template>
  <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
    <!-- Total Workouts -->
    <div class="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
      <div class="flex items-center">
        <div class="p-3 bg-primary-100 rounded-lg">
          <span class="text-xl">🏋️</span>
        </div>
        <div class="ml-4">
          <p class="text-sm font-medium text-gray-600">Total Workouts</p>
          <p class="text-2xl font-bold text-gray-900">{{ stats.totalWorkouts }}</p>
        </div>
      </div>
    </div>

    <!-- Total Duration -->
    <div class="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
      <div class="flex items-center">
        <div class="p-3 bg-blue-100 rounded-lg">
          <span class="text-xl">⏱️</span>
        </div>
        <div class="ml-4">
          <p class="text-sm font-medium text-gray-600">Total Time</p>
          <p class="text-2xl font-bold text-gray-900">{{ formatHours(stats.totalDuration) }}</p>
        </div>
      </div>
    </div>

    <!-- Calories Burned -->
    <div class="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
      <div class="flex items-center">
        <div class="p-3 bg-red-100 rounded-lg">
          <span class="text-xl">🔥</span>
        </div>
        <div class="ml-4">
          <p class="text-sm font-medium text-gray-600">Calories</p>
          <p class="text-2xl font-bold text-gray-900">{{ stats.totalCalories }}</p>
        </div>
      </div>
    </div>

    <!-- Workout Types -->
    <div class="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
      <div class="flex items-center">
        <div class="p-3 bg-green-100 rounded-lg">
          <span class="text-xl">📊</span>
        </div>
        <div class="ml-4">
          <p class="text-sm font-medium text-gray-600">Types</p>
          <p class="text-lg font-bold text-gray-900">
            {{ Object.keys(stats).filter(key => key.includes('Count')).length }}
          </p>
          <p class="text-xs text-gray-500">categories</p>
        </div>
      </div>
    </div>
  </div>
</template>