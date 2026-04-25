<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useWorkoutStore } from '../store'
import type { Workout } from '@/types'

const router = useRouter()
const workoutStore = useWorkoutStore()

const formData = reactive({
  name: '',
  type: 'strength' as Workout['type'],
  duration: 30,
  calories: 200,
  difficulty: 'medium' as Workout['difficulty'],
  equipment: [] as string[],
  instructions: [] as string[]
})

const newInstruction = ref('')
const newEquipment = ref('')
const isSubmitting = ref(false)
const errors = ref<Record<string, string>>({})

const workoutTypes = [
  { value: 'strength', label: 'Strength', icon: '💪' },
  { value: 'cardio', label: 'Cardio', icon: '🏃' },
  { value: 'hiit', label: 'HIIT', icon: '⚡' },
  { value: 'flexibility', label: 'Flexibility', icon: '🧘' }
]

const difficulties = [
  { value: 'easy', label: 'Easy', color: 'bg-green-100 text-green-800' },
  { value: 'medium', label: 'Medium', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'hard', label: 'Hard', color: 'bg-red-100 text-red-800' }
]

const validateForm = () => {
  errors.value = {}
  
  if (!formData.name.trim()) {
    errors.value.name = 'Workout name is required'
  }
  
  if (formData.duration <= 0) {
    errors.value.duration = 'Duration must be greater than 0'
  }
  
  if (formData.calories <= 0) {
    errors.value.calories = 'Calories must be greater than 0'
  }
  
  return Object.keys(errors.value).length === 0
}

const addInstruction = () => {
  if (newInstruction.value.trim()) {
    formData.instructions.push(newInstruction.value.trim())
    newInstruction.value = ''
  }
}

const removeInstruction = (index: number) => {
  formData.instructions.splice(index, 1)
}

const addEquipment = () => {
  if (newEquipment.value.trim()) {
    if (!formData.equipment.includes(newEquipment.value.trim())) {
      formData.equipment.push(newEquipment.value.trim())
    }
    newEquipment.value = ''
  }
}

const removeEquipment = (item: string) => {
  const index = formData.equipment.indexOf(item)
  if (index > -1) {
    formData.equipment.splice(index, 1)
  }
}

const handleSubmit = async () => {
  if (!validateForm()) return
  
  isSubmitting.value = true
  try {
    await workoutStore.createWorkout(formData)
    router.push('/workout')
  } catch (error) {
    console.error('Failed to create workout:', error)
  } finally {
    isSubmitting.value = false
  }
}

const cancel = () => {
  router.push('/workout')
}
</script>

<template>
  <div class="max-w-3xl mx-auto">
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-900 mb-2">Create New Workout</h1>
      <p class="text-gray-600">Design your perfect workout routine</p>
    </div>

    <form @submit.prevent="handleSubmit" class="bg-white rounded-xl shadow-sm p-6">
      <!-- Basic Info -->
      <div class="mb-8">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Basic Information</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <!-- Name -->
          <div class="md:col-span-2">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Workout Name *
            </label>
            <input
              v-model="formData.name"
              type="text"
              placeholder="e.g., Morning Strength Routine"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              :class="{ 'border-red-300': errors.name }"
            />
            <p v-if="errors.name" class="mt-1 text-sm text-red-600">{{ errors.name }}</p>
          </div>

          <!-- Type -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Workout Type
            </label>
            <div class="grid grid-cols-2 gap-2">
              <button
                v-for="type in workoutTypes"
                :key="type.value"
                type="button"
                @click="formData.type = type.value as Workout['type']"
                class="flex items-center justify-center p-3 rounded-lg border transition-colors"
                :class="[
                  formData.type === type.value
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-300 hover:border-gray-400'
                ]"
              >
                <span class="text-lg mr-2">{{ type.icon }}</span>
                <span class="text-sm font-medium">{{ type.label }}</span>
              </button>
            </div>
          </div>

          <!-- Difficulty -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Difficulty Level
            </label>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="diff in difficulties"
                :key="diff.value"
                type="button"
                @click="formData.difficulty = diff.value as Workout['difficulty']"
                class="px-3 py-2 rounded-full text-sm font-medium transition-colors"
                :class="[
                  formData.difficulty === diff.value ? diff.color : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                ]"
              >
                {{ diff.label }}
              </button>
            </div>
          </div>

          <!-- Duration -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Duration (minutes) *
            </label>
            <input
              v-model.number="formData.duration"
              type="number"
              min="1"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              :class="{ 'border-red-300': errors.duration }"
            />
            <p v-if="errors.duration" class="mt-1 text-sm text-red-600">{{ errors.duration }}</p>
          </div>

          <!-- Calories -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Estimated Calories *
            </label>
            <input
              v-model.number="formData.calories"
              type="number"
              min="1"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              :class="{ 'border-red-300': errors.calories }"
            />
            <p v-if="errors.calories" class="mt-1 text-sm text-red-600">{{ errors.calories }}</p>
          </div>
        </div>
      </div>

      <!-- Equipment -->
      <div class="mb-8">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Equipment</h2>
        <div class="flex mb-3">
          <input
            v-model="newEquipment"
            type="text"
            placeholder="Add equipment (e.g., dumbbells, resistance band)"
            class="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            @keyup.enter="addEquipment"
          />
          <button
            type="button"
            @click="addEquipment"
            class="px-4 py-2 bg-gray-100 text-gray-700 rounded-r-lg border border-l-0 border-gray-300 hover:bg-gray-200 transition-colors"
          >
            Add
          </button>
        </div>
        <div class="flex flex-wrap gap-2">
          <span
            v-for="item in formData.equipment"
            :key="item"
            class="px-3 py-1 bg-primary-100 text-primary-800 rounded-full flex items-center"
          >
            {{ item }}
            <button
              type="button"
              @click="removeEquipment(item)"
              class="ml-2 text-primary-600 hover:text-primary-800"
            >
              ×
            </button>
          </span>
        </div>
      </div>

      <!-- Instructions -->
      <div class="mb-8">
        <h2 class="text-lg font-semibold text-gray-900 mb-4">Instructions</h2>
        <div class="flex mb-3">
          <input
            v-model="newInstruction"
            type="text"
            placeholder="Add instruction step"
            class="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            @keyup.enter="addInstruction"
          />
          <button
            type="button"
            @click="addInstruction"
            class="px-4 py-2 bg-gray-100 text-gray-700 rounded-r-lg border border-l-0 border-gray-300 hover:bg-gray-200 transition-colors"
          >
            Add Step
          </button>
        </div>
        <ol class="space-y-2">
          <li
            v-for="(instruction, index) in formData.instructions"
            :key="index"
            class="flex items-center p-3 bg-gray-50 rounded-lg"
          >
            <span class="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-800 rounded-full flex items-center justify-center text-sm font-medium mr-3">
              {{ index + 1 }}
            </span>
            <span class="flex-1 text-gray-700">{{ instruction }}</span>
            <button
              type="button"
              @click="removeInstruction(index)"
              class="ml-2 text-red-500 hover:text-red-700"
            >
              Remove
            </button>
          </li>
        </ol>
      </div>

      <!-- Form Actions -->
      <div class="flex justify-end space-x-4 pt-6 border-t border-gray-200">
        <button
          type="button"
          @click="cancel"
          class="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          :disabled="isSubmitting"
          class="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
        >
          <span v-if="isSubmitting" class="animate-spin mr-2">⏳</span>
          {{ isSubmitting ? 'Creating...' : 'Create Workout' }}
        </button>
      </div>
    </form>
  </div>
</template>