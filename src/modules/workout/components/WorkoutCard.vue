<script setup lang="ts">
import type { Workout } from '@/types'

interface Props {
  workout: Workout
}

interface Emits {
  (e: 'start', workoutId: string): void
}

defineProps<Props>()
const emit = defineEmits<Emits>()

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case 'easy': return 'bg-green-100 text-green-800'
    case 'medium': return 'bg-yellow-100 text-yellow-800'
    case 'hard': return 'bg-red-100 text-red-800'
    default: return 'bg-gray-100 text-gray-800'
  }
}

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'strength': return '💪'
    case 'cardio': return '🏃'
    case 'hiit': return '⚡'
    case 'flexibility': return '🧘'
    default: return '🏋️'
  }
}

const formatDuration = (minutes: number) => {
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
}
</script>

<template>
  <div class="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow overflow-hidden">
    <!-- Header -->
    <div class="p-5 pb-3">
      <div class="flex justify-between items-start mb-3">
        <div class="flex items-center">
          <span class="text-2xl mr-2">{{ getTypeIcon(workout.type) }}</span>
          <span class="px-2 py-1 text-xs font-medium rounded-full" :class="getDifficultyColor(workout.difficulty)">
            {{ workout.difficulty }}
          </span>
        </div>
        <div class="text-right">
          <div class="text-lg font-bold text-gray-900">{{ formatDuration(workout.duration) }}</div>
          <div class="text-sm text-gray-500">{{ workout.calories }} cal</div>
        </div>
      </div>
      
      <h3 class="text-lg font-semibold text-gray-900 mb-2">{{ workout.name }}</h3>
      
      <div class="flex flex-wrap gap-1 mb-3">
        <span
          v-for="equipment in workout.equipment"
          :key="equipment"
          class="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
        >
          {{ equipment }}
        </span>
      </div>
    </div>

    <!-- Footer -->
    <div class="px-5 py-4 bg-gray-50 border-t border-gray-100">
      <div class="flex justify-between items-center">
        <div class="text-sm text-gray-500">
          Created {{ new Date(workout.createdAt).toLocaleDateString() }}
        </div>
        <button
          @click="emit('start', workout.id)"
          class="px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors"
        >
          Start Workout
        </button>
      </div>
    </div>
  </div>
</template>