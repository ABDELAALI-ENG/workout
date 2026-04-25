<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useMindfulnessStore } from '../store'
import type { MeditationSession } from '@/types'

const router = useRouter()
const mindfulnessStore = useMindfulnessStore()

const formData = reactive({
  type: 'meditation' as MeditationSession['type'],
  title: '',
  description: '',
  duration: 10
})

const isTimerActive = ref(false)
const timeRemaining = ref(0)
let timerInterval: number | null = null
const isSubmitting = ref(false)

const sessionTypes = [
  { value: 'meditation', label: 'Meditation', icon: '🧘' },
  { value: 'breathing', label: 'Breathing Exercise', icon: '💨' },
  { value: 'yoga', label: 'Yoga', icon: '🧘‍♀️' },
  { value: 'stretching', label: 'Stretching', icon: '🤸' }
]

const presetDurations = [
  { value: 5, label: '5 minutes' },
  { value: 10, label: '10 minutes' },
  { value: 15, label: '15 minutes' },
  { value: 20, label: '20 minutes' },
  { value: 30, label: '30 minutes' }
]

const startTimer = () => {
  if (isTimerActive.value || timeRemaining.value <= 0) return
  
  isTimerActive.value = true
  timeRemaining.value = formData.duration * 60 // Convert to seconds
  
  timerInterval = window.setInterval(() => {
    timeRemaining.value -= 1
    
    if (timeRemaining.value <= 0) {
      stopTimer()
      completeSession()
    }
  }, 1000)
}

const stopTimer = () => {
  if (timerInterval) {
    clearInterval(timerInterval)
    timerInterval = null
  }
  isTimerActive.value = false
}

const resetTimer = () => {
  stopTimer()
  timeRemaining.value = formData.duration * 60
}

const formatTime = (seconds: number) => {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
}

const completeSession = async () => {
  isSubmitting.value = true
  try {
    const sessionData: Omit<MeditationSession, 'id' | 'date'> = {
      type: formData.type,
      title: formData.title || `${formData.type} Session`,
      description: formData.description,
      duration: formData.duration
    }
    
    await mindfulnessStore.startSession(sessionData)
    router.push('/mindfulness')
  } catch (error) {
    console.error('Failed to complete session:', error)
  } finally {
    isSubmitting.value = false
  }
}

const cancel = () => {
  stopTimer()
  router.push('/mindfulness')
}

onUnmounted(() => {
  if (timerInterval) {
    clearInterval(timerInterval)
  }
})

onMounted(() => {
  timeRemaining.value = formData.duration * 60
})
</script>

<template>
  <div class="max-w-2xl mx-auto">
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-900 mb-2">Meditation Session</h1>
      <p class="text-gray-600">Take time to center yourself and focus on mindfulness</p>
    </div>

    <div class="bg-white rounded-xl shadow-sm p-6">
      <!-- Session Setup -->
      <div v-if="!isTimerActive && timeRemaining === formData.duration * 60" class="space-y-6">
        <!-- Session Type -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-3">
            Session Type
          </label>
          <div class="grid grid-cols-2 gap-3">
            <button
              v-for="type in sessionTypes"
              :key="type.value"
              type="button"
              @click="formData.type = type.value as MeditationSession['type']"
              class="flex items-center p-4 rounded-lg border transition-colors"
              :class="[
                formData.type === type.value
                  ? 'border-primary-500 bg-primary-50 text-primary-700'
                  : 'border-gray-300 hover:border-gray-400'
              ]"
            >
              <span class="text-2xl mr-3">{{ type.icon }}</span>
              <span class="font-medium">{{ type.label }}</span>
            </button>
          </div>
        </div>

        <!-- Title -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Session Title
          </label>
          <input
            v-model="formData.title"
            type="text"
            placeholder="e.g., Morning Mindfulness"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <!-- Duration -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Duration
          </label>
          <select
            v-model.number="formData.duration"
            @change="timeRemaining = formData.duration * 60"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option
              v-for="duration in presetDurations"
              :key="duration.value"
              :value="duration.value"
            >
              {{ duration.label }}
            </option>
          </select>
        </div>

        <!-- Description -->
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-2">
            Description (Optional)
          </label>
          <textarea
            v-model="formData.description"
            rows="3"
            placeholder="Brief description of your session intention..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          ></textarea>
        </div>

        <!-- Start Button -->
        <div class="pt-4">
          <button
            @click="startTimer"
            class="w-full py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
          >
            Start Session
          </button>
        </div>
      </div>

      <!-- Active Session -->
      <div v-else class="text-center py-8">
        <!-- Timer Display -->
        <div class="mb-8">
          <div class="text-6xl font-mono font-bold text-primary-600 mb-4">
            {{ formatTime(timeRemaining) }}
          </div>
          <div class="text-xl text-gray-700 mb-2">
            {{ formData.title || `${formData.type} Session` }}
          </div>
          <div class="text-gray-500">
            {{ sessionTypes.find(t => t.value === formData.type)?.label }}
          </div>
        </div>

        <!-- Controls -->
        <div class="flex justify-center space-x-4">
          <button
            v-if="!isTimerActive"
            @click="startTimer"
            class="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            Resume
          </button>
          <button
            v-else
            @click="stopTimer"
            class="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            Pause
          </button>
          <button
            @click="resetTimer"
            class="px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            Reset
          </button>
        </div>

        <!-- Completion -->
        <div v-if="timeRemaining <= 0" class="mt-8">
          <div class="text-2xl mb-4">🎉</div>
          <h3 class="text-xl font-semibold text-gray-900 mb-2">Session Complete!</h3>
          <p class="text-gray-600 mb-6">Great job completing your mindfulness practice</p>
          <button
            @click="completeSession"
            :disabled="isSubmitting"
            class="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 flex items-center mx-auto"
          >
            <span v-if="isSubmitting" class="animate-spin mr-2">⏳</span>
            {{ isSubmitting ? 'Saving...' : 'Finish Session' }}
          </button>
        </div>
      </div>

      <!-- Cancel Button -->
      <div class="mt-6 pt-6 border-t border-gray-200">
        <button
          @click="cancel"
          class="w-full py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel Session
        </button>
      </div>
    </div>
  </div>
</template>