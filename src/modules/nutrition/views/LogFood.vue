<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useNutritionStore } from '../store'
import type { FoodItem, NutritionEntry } from '@/types'

const router = useRouter()
const nutritionStore = useNutritionStore()

const formData = ref({
  mealType: 'breakfast' as NutritionEntry['mealType'],
  foods: [] as FoodItem[],
  notes: ''
})

const newFood = ref('')
const isSubmitting = ref(false)

const mealTypes = [
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'lunch', label: 'Lunch' },
  { value: 'dinner', label: 'Dinner' },
  { value: 'snack', label: 'Snack' }
]

const addFood = () => {
  // In a real app, this would search a food database
  if (newFood.value.trim()) {
    const mockFood: FoodItem = {
      id: `food_${Date.now()}`,
      name: newFood.value.trim(),
      amount: 100,
      unit: 'g',
      calories: 100,
      protein: 10,
      carbs: 20,
      fat: 5
    }
    formData.value.foods.push(mockFood)
    newFood.value = ''
  }
}

const removeFood = (index: number) => {
  formData.value.foods.splice(index, 1)
}

const calculateTotals = () => {
  return {
    calories: formData.value.foods.reduce((sum, food) => sum + food.calories, 0),
    protein: formData.value.foods.reduce((sum, food) => sum + food.protein, 0),
    carbs: formData.value.foods.reduce((sum, food) => sum + food.carbs, 0),
    fat: formData.value.foods.reduce((sum, food) => sum + food.fat, 0)
  }
}

const handleSubmit = async () => {
  isSubmitting.value = true
  try {
    const totals = calculateTotals()
    const entryData: Omit<NutritionEntry, 'id'> = {
      date: new Date(),
      mealType: formData.value.mealType,
      foods: formData.value.foods,
      totalCalories: totals.calories,
      macros: {
        protein: totals.protein,
        carbs: totals.carbs,
        fat: totals.fat
      }
    }
    
    await nutritionStore.addEntry(entryData)
    router.push('/nutrition')
  } catch (error) {
    console.error('Failed to log food:', error)
  } finally {
    isSubmitting.value = false
  }
}

const cancel = () => {
  router.push('/nutrition')
}
</script>

<template>
  <div class="max-w-2xl mx-auto">
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-900 mb-2">Log Food Intake</h1>
      <p class="text-gray-600">Track what you eat throughout the day</p>
    </div>

    <form @submit.prevent="handleSubmit" class="bg-white rounded-xl shadow-sm p-6">
      <!-- Meal Type -->
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Meal Type
        </label>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-2">
          <button
            v-for="meal in mealTypes"
            :key="meal.value"
            type="button"
            @click="formData.mealType = meal.value as NutritionEntry['mealType']"
            class="py-2 px-3 rounded-lg border transition-colors text-sm"
            :class="[
              formData.mealType === meal.value
                ? 'border-primary-500 bg-primary-50 text-primary-700'
                : 'border-gray-300 hover:border-gray-400'
            ]"
          >
            {{ meal.label }}
          </button>
        </div>
      </div>

      <!-- Food Items -->
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Foods
        </label>
        
        <!-- Add Food Input -->
        <div class="flex mb-3">
          <input
            v-model="newFood"
            type="text"
            placeholder="Search or add food..."
            class="flex-1 px-4 py-2 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            @keyup.enter="addFood"
          />
          <button
            type="button"
            @click="addFood"
            class="px-4 py-2 bg-gray-100 text-gray-700 rounded-r-lg border border-l-0 border-gray-300 hover:bg-gray-200 transition-colors"
          >
            Add
          </button>
        </div>

        <!-- Food List -->
        <div class="space-y-2">
          <div
            v-for="(food, index) in formData.foods"
            :key="index"
            class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
          >
            <div>
              <div class="font-medium text-gray-900">{{ food.name }}</div>
              <div class="text-sm text-gray-600">
                {{ food.amount }}{{ food.unit }} • {{ food.calories }} cal
              </div>
            </div>
            <button
              type="button"
              @click="removeFood(index)"
              class="text-red-500 hover:text-red-700"
            >
              Remove
            </button>
          </div>
          
          <div v-if="formData.foods.length === 0" class="text-center py-8 text-gray-500">
            No foods added yet
          </div>
        </div>
      </div>

      <!-- Notes -->
      <div class="mb-6">
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Notes (Optional)
        </label>
        <textarea
          v-model="formData.notes"
          rows="3"
          placeholder="How did you feel after eating? Any observations?"
          class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
        ></textarea>
      </div>

      <!-- Totals Preview -->
      <div v-if="formData.foods.length > 0" class="mb-6 p-4 bg-blue-50 rounded-lg">
        <h3 class="font-medium text-gray-900 mb-2">Nutritional Summary</h3>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <div class="text-gray-600">Calories</div>
            <div class="font-semibold text-gray-900">{{ calculateTotals().calories }} cal</div>
          </div>
          <div>
            <div class="text-gray-600">Protein</div>
            <div class="font-semibold text-gray-900">{{ calculateTotals().protein }}g</div>
          </div>
          <div>
            <div class="text-gray-600">Carbs</div>
            <div class="font-semibold text-gray-900">{{ calculateTotals().carbs }}g</div>
          </div>
          <div>
            <div class="text-gray-600">Fat</div>
            <div class="font-semibold text-gray-900">{{ calculateTotals().fat }}g</div>
          </div>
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
          :disabled="isSubmitting || formData.foods.length === 0"
          class="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
        >
          <span v-if="isSubmitting" class="animate-spin mr-2">⏳</span>
          {{ isSubmitting ? 'Logging...' : 'Log Food' }}
        </button>
      </div>
    </form>
  </div>
</template>