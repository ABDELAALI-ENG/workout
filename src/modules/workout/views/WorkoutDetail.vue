<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useWorkoutStore } from '../store'
import type { Exercise } from '@/types'

const route = useRoute()
const router = useRouter()
const workoutStore = useWorkoutStore()

const workoutId = route.params.id as string
const activeTab = ref<'overview' | 'exercises'>('overview')
const isTimerRunning = ref(false)
const timeElapsed = ref(0)
let timerInterval: number | null = null

const workout = computed(() => 
  workoutStore.workoutById(workoutId) || workoutStore.currentWorkout
)

const exercises = computed(() => workoutStore.exercises)

onMounted(() => {
  if (!workout.value) {
    workoutStore.fetchWorkouts()
  }
})

const startTimer = () => {
  if (timerInterval) return
  
  isTimerRunning.value = true
  timerInterval = setInterval(() => {
    timeElapsed.value += 1
  }, 1000)
}

const stopTimer = () => {
  if (timerInterval) {
    clearInterval(timerInterval)
    timerInterval = null
  }
  isTimerRunning.value = false
}

const resetTimer = () => {
  stopTimer()
  timeElapsed.value = 0
}

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

const goBack = () => {
  router.push('/workout')
}
</script>

<template>
  <div v-if="workout" class="max-w-4xl mx-auto">
    <!-- Header -->
    <div class="mb-6">
      <button
        @click="goBack"
        class="flex items-center text-gray-600 hover:text-gray-900 mb-4"
      >
        <span class="mr-2">←</span>
        Back to Workouts
      </button>
      
      <div class="bg-white rounded-xl shadow-sm p-6">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 class="text-3xl font-bold text-gray-900 mb-2">{{ workout.name }}</h1>
            <div class="flex flex-wrap gap-2 mb-4">
              <span class="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-sm font-medium">
                {{ workout.type }}
              </span>
              <span class="px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-medium">
                {{ workout.difficulty }}
              </span>
              <span class="px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-sm font-medium">
                {{ workout.duration }} min
              </span>
              <span class="px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium">
                {{ workout.calories }} cal
              </span>
            </div>
          </div>
          
          <!-- Timer Controls -->
          <div class="flex items-center space-x-3 mt-4 md:mt-0">
            <div class="text-2xl font-mono bg-gray-100 px-4 py-2 rounded-lg">
              {{ formatTime(timeElapsed) }}
            </div>
            <button
              v-if="!isTimerRunning"
              @click="startTimer"
              class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              Start
            </button>
            <button
              v-else
              @click="stopTimer"
              class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Stop
            </button>
            <button
              @click="resetTimer"
              class="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <div class="bg-white rounded-xl shadow-sm mb-6">
      <div class="border-b border-gray-200">
        <nav class="flex">
          <button
            @click="activeTab = 'overview'"
            class="px-6 py-4 font-medium text-sm border-b-2 transition-colors"
            :class="[
              activeTab === 'overview'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            ]"
          >
            Overview
          </button>
          <button
            @click="activeTab = 'exercises'"
            class="px-6 py-4 font-medium text-sm border-b-2 transition-colors"
            :class="[
              activeTab === 'exercises'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            ]"
          >
            Exercises ({{ exercises.length }})
          </button>
        </nav>
      </div>

      <!-- Tab Content -->
      <div class="p-6">
        <!-- Overview Tab -->
        <div v-show="activeTab === 'overview'">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Instructions</h3>
          <ol class="space-y-3">
            <li
              v-for="(instruction, index) in workout.instructions"
              :key="index"
              class="flex items-start"
            >
              <span class="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-800 rounded-full flex items-center justify-center text-sm font-medium mr-3 mt-0.5">
                {{ index + 1 }}
              </span>
              <span class="text-gray-700">{{ instruction }}</span>
            </li>
          </ol>

          <div class="mt-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Equipment Needed</h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="item in workout.equipment"
                :key="item"
                class="px-3 py-1 bg-gray-100 text-gray-800 rounded-lg"
              >
                {{ item }}
              </span>
              <span v-if="workout.equipment.length === 0" class="text-gray-500">
                No special equipment required
              </span>
            </div>
          </div>
        </div>

        <!-- Exercises Tab -->
        <div v-show="activeTab === 'exercises'">
          <div v-if="exercises.length === 0" class="text-center py-8">
            <div class="text-gray-400 text-4xl mb-2">📋</div>
            <p class="text-gray-600">No exercises configured for this workout</p>
          </div>
          
          <div v-else class="space-y-4">
            <div
              v-for="exercise in exercises"
              :key="exercise.id"
              class="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
            >
              <div class="flex justify-between items-start">
                <div>
                  <h4 class="font-semibold text-gray-900">{{ exercise.name }}</h4>
                  <p class="text-sm text-gray-600 mt-1">{{ exercise.muscleGroup }}</p>
                  <div class="flex items-center mt-2 space-x-4">
                    <span class="text-sm text-gray-700">
                      <span class="font-medium">{{ exercise.sets }}</span> sets
                    </span>
                    <span class="text-sm text-gray-700">
                      <span class="font-medium">{{ exercise.reps }}</span> reps
                    </span>
                    <span v-if="exercise.weight" class="text-sm text-gray-700">
                      <span class="font-medium">{{ exercise.weight }}kg</span>
                    </span>
                    <span v-if="exercise.restTime" class="text-sm text-gray-700">
                      Rest: <span class="font-medium">{{ exercise.restTime }}s</span>
                    </span>
                  </div>
                </div>
                <div class="flex space-x-2">
                  <button class="px-3 py-1 bg-blue-100 text-blue-800 rounded text-sm hover:bg-blue-200 transition-colors">
                    Edit
                  </button>
                  <button class="px-3 py-1 bg-gray-100 text-gray-800 rounded text-sm hover:bg-gray-200 transition-colors">
                    ✓
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="text-center py-12">
    <div class="text-gray-400 text-6xl mb-4">🏋️</div>
    <h2 class="text-xl font-semibold text-gray-900 mb-2">Workout Not Found</h2>
    <p class="text-gray-600 mb-6">The workout you're looking for doesn't exist or has been removed.</p>
    <button
      @click="goBack"
      class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
    >
      Back to Workouts
    </button>
  </div>
</template>