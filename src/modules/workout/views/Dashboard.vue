<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useWorkoutStore } from '../store'
import WorkoutCard from '../components/WorkoutCard.vue'
import WorkoutStats from '../components/WorkoutStats.vue'

const router = useRouter()
const workoutStore = useWorkoutStore()
const searchTerm = ref('')

const filteredWorkouts = computed(() => {
  if (!searchTerm.value) return workoutStore.workouts
  return workoutStore.workouts.filter(workout =>
    workout.name.toLowerCase().includes(searchTerm.value.toLowerCase())
  )
})

const quickWorkouts = computed(() => 
  workoutStore.workouts.filter(w => w.duration <= 30)
)

const favoriteWorkouts = computed(() => 
  workoutStore.workouts.filter(w => w.type === 'strength')
)

onMounted(() => {
  workoutStore.fetchWorkouts()
  workoutStore.fetchExercises()
})

const startWorkout = (workoutId: string) => {
  workoutStore.startWorkout(workoutId)
  router.push(`/workout/${workoutId}`)
}

const createWorkout = () => {
  router.push('/workout/create')
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Workout Dashboard</h1>
        <p class="text-gray-600 mt-1">Track your fitness journey and discover new workouts</p>
      </div>
      <button
        @click="createWorkout"
        class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center"
      >
        <span class="mr-2">+</span>
        Create Workout
      </button>
    </div>

    <!-- Stats Overview -->
    <WorkoutStats />

    <!-- Quick Workouts Section -->
    <section v-if="quickWorkouts.length > 0">
      <h2 class="text-xl font-semibold text-gray-900 mb-4">Quick Workouts (< 30 min)</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <WorkoutCard
          v-for="workout in quickWorkouts"
          :key="workout.id"
          :workout="workout"
          @start="startWorkout(workout.id)"
        />
      </div>
    </section>

    <!-- Search Bar -->
    <div class="bg-white rounded-lg shadow-sm p-4">
      <div class="relative">
        <input
          v-model="searchTerm"
          type="text"
          placeholder="Search workouts..."
          class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        />
        <div class="absolute left-3 top-2.5 text-gray-400">
          🔍
        </div>
      </div>
    </div>

    <!-- All Workouts -->
    <section>
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-semibold text-gray-900">All Workouts</h2>
        <div class="text-sm text-gray-500">
          {{ filteredWorkouts.length }} workouts
        </div>
      </div>
      
      <div v-if="workoutStore.loading" class="text-center py-8">
        <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <p class="mt-2 text-gray-600">Loading workouts...</p>
      </div>
      
      <div v-else-if="filteredWorkouts.length === 0" class="text-center py-8">
        <div class="text-gray-400 text-4xl mb-2">🏋️</div>
        <p class="text-gray-600">No workouts found</p>
        <button
          @click="createWorkout"
          class="mt-4 px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
        >
          Create Your First Workout
        </button>
      </div>
      
      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <WorkoutCard
          v-for="workout in filteredWorkouts"
          :key="workout.id"
          :workout="workout"
          @start="startWorkout(workout.id)"
        />
      </div>
    </section>

    <!-- Error Message -->
    <div
      v-if="workoutStore.error"
      class="bg-red-50 border border-red-200 rounded-lg p-4"
    >
      <div class="flex items-center">
        <div class="text-red-500 mr-2">⚠️</div>
        <span class="text-red-700">{{ workoutStore.error }}</span>
      </div>
    </div>
  </div>
</template>