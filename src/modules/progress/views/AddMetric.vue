<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useProgressStore } from '../store'
import type { ProgressMetric } from '@/types'

const router = useRouter()
const progressStore = useProgressStore()

const formData = reactive({
  type: 'weight' as ProgressMetric['type'],
  value: 0,
  unit: 'kg',
  notes: ''
})

const isSubmitting = ref(false)

const metricTypes = [
  { value: 'weight', label: 'Weight', unit: 'kg/lbs' },
  { value: 'bodyFat', label: 'Body Fat', unit: '%' },
  { value: 'muscleMass', label: 'Muscle Mass', unit: 'kg/lbs' },
  { value: 'waist', label: 'Waist Measurement', unit: 'cm/in' },
  { value: 'benchPress', label: 'Bench Press', unit: 'kg/lbs' },
  { value: 'squat', label: 'Squat', unit: 'kg/lbs' }
]

const getUnitForType = (type: string) => {
  const metric = metricTypes.find(m => m.value === type)
  return metric ? metric.unit : 'units'
}

const handleSubmit = async () => {
  isSubmitting.value = true
  try {
    const metricData: Omit<ProgressMetric, 'id'> = {
      date: new Date(),
      type: formData.type,
      value: formData.value,
      unit: formData.unit
    }
    
    await progressStore.addMetric(metricData)
    router.push('/progress')
  } catch (error) {
    console.error('Failed to add metric:', error)
  } finally {
    isSubmitting.value = false
  }
}

const cancel = () => {
  router.push('/progress')
}
</script>

<template>
  <div class="max-w-2xl mx-auto">
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-900 mb-2">Add Progress Metric</h1>
      <p class="text-gray-600">Track your fitness measurements and achievements</p>
    </div>

    <form @submit.prevent="handleSubmit" class="bg-white rounded-xl shadow-sm p-6">
      <!-- Metric Type -->
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Metric Type *
        </label>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <button
            v-for="metric in metricTypes"
            :key="metric.value"
            type="button"
            @click="formData.type = metric.value as ProgressMetric['type']; formData.unit = metric.unit.split('/')[0]"
            class="p-4 rounded-lg border text-left transition-colors"
            :class="[
              formData.type === metric.value
                ? 'border-primary-500 bg-primary-50 text-primary-700'
                : 'border-gray-300 hover:border-gray-400'
            ]"
          >
            <div class="font-medium">{{ metric.label }}</div>
            <div class="text-sm opacity-75">{{ metric.unit }}</div>
          </button>
        </div>
      </div>

      <!-- Value and Unit -->
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Measurement Value *
        </label>
        <div class="flex gap-3">
          <input
            v-model.number="formData.value"
            type="number"
            step="0.1"
            min="0"
            required
            class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="Enter value"
          />
          <select
            v-model="formData.unit"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            <option value="kg">kg</option>
            <option value="lbs">lbs</option>
            <option value="%">%</option>
            <option value="cm">cm</option>
            <option value="in">in</option>
          </select>
        </div>
        <p class="mt-2 text-sm text-gray-500">
          Current selection: {{ getUnitForType(formData.type) }}
        </p>
      </div>

      <!-- Notes -->
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Notes (Optional)
        </label>
        <textarea
          v-model="formData.notes"
          rows="3"
          placeholder="Any additional notes about this measurement..."
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        ></textarea>
      </div>

      <!-- Preview -->
      <div class="mb-6 p-4 bg-blue-50 rounded-lg">
        <h3 class="font-medium text-gray-900 mb-2">Preview</h3>
        <div class="text-gray-700">
          Recording <span class="font-semibold">{{ formData.value }} {{ formData.unit }}</span> for 
          <span class="font-semibold">{{ metricTypes.find(m => m.value === formData.type)?.label }}</span> 
          on {{ new Date().toLocaleDateString() }}
        </div>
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
          :disabled="isSubmitting || formData.value <= 0"
          class="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
        >
          <span v-if="isSubmitting" class="animate-spin mr-2">⏳</span>
          {{ isSubmitting ? 'Saving...' : 'Save Metric' }}
        </button>
      </div>
    </form>
  </div>
</template>