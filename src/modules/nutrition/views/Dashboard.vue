<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useNutritionStore } from '../store'
import type { NutritionEntry } from '@/types'

const router = useRouter()
const nutritionStore = useNutritionStore()
const activeTab = ref('today')
const selectedDate = ref(new Date().toISOString().split('T')[0])

onMounted(() => {
  nutritionStore.fetchEntries()
})

const todaysEntries = computed(() => {
  const today = new Date().toDateString()
  return nutritionStore.entries.filter(entry => 
    new Date(entry.date).toDateString() === today
  )
})

const weeklyEntries = computed(() => {
  const oneWeekAgo = new Date()
  oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)
  return nutritionStore.entries.filter(entry => 
    new Date(entry.date) >= oneWeekAgo
  )
})

const totalDailyCalories = computed(() => {
  return todaysEntries.value.reduce((sum, entry) => sum + entry.totalCalories, 0)
})

const totalDailyMacros = computed(() => {
  return todaysEntries.value.reduce((totals, entry) => ({
    protein: totals.protein + entry.macros.protein,
    carbs: totals.carbs + entry.macros.carbs,
    fat: totals.fat + entry.macros.fat
  }), { protein: 0, carbs: 0, fat: 0 })
})

const mealTypeCounts = computed(() => {
  return todaysEntries.value.reduce((counts, entry) => {
    counts[entry.mealType] = (counts[entry.mealType] || 0) + 1
    return counts
  }, {} as Record<string, number>)
})

const getCalorieGoal = () => 2000
const getMacroGoals = () => ({ protein: 150, carbs: 250, fat: 70 })

const caloriePercentage = computed(() => {
  const goal = getCalorieGoal()
  return Math.min(100, Math.round((totalDailyCalories.value / goal) * 100))
})

const macroPercentages = computed(() => {
  const goals = getMacroGoals()
  return {
    protein: Math.min(100, Math.round((totalDailyMacros.value.protein / goals.protein) * 100)),
    carbs: Math.min(100, Math.round((totalDailyMacros.value.carbs / goals.carbs) * 100)),
    fat: Math.min(100, Math.round((totalDailyMacros.value.fat / goals.fat) * 100))
  }
})

const formatDate = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  })
}

const logFood = () => {
  router.push('/nutrition/log')
}

const viewEntryDetails = (entry: NutritionEntry) => {
  console.log('Viewing entry:', entry)
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Nutrition Dashboard</h1>
        <p class="text-gray-600 mt-1">Track your daily nutrition and macronutrients</p>
      </div>
      <button
        @click="logFood"
        class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center"
      >
        <span class="mr-2">+</span>
        Log Food
      </button>
    </div>

    <!-- Daily Summary Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <!-- Calories -->
      <div class="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <div class="flex items-center">
          <div class="p-3 bg-orange-100 rounded-lg">
            <span class="text-xl">🔥</span>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Calories</p>
            <p class="text-2xl font-bold text-gray-900">{{ totalDailyCalories }}/{{ getCalorieGoal() }}</p>
            <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                class="bg-orange-500 h-2 rounded-full" 
                :style="{ width: caloriePercentage + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Protein -->
      <div class="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <div class="flex items-center">
          <div class="p-3 bg-blue-100 rounded-lg">
            <span class="text-xl">🥩</span>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Protein</p>
            <p class="text-2xl font-bold text-gray-900">{{ Math.round(totalDailyMacros.protein) }}g</p>
            <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                class="bg-blue-500 h-2 rounded-full" 
                :style="{ width: macroPercentages.protein + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Carbs -->
      <div class="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <div class="flex items-center">
          <div class="p-3 bg-green-100 rounded-lg">
            <span class="text-xl">🍞</span>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Carbs</p>
            <p class="text-2xl font-bold text-gray-900">{{ Math.round(totalDailyMacros.carbs) }}g</p>
            <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                class="bg-green-500 h-2 rounded-full" 
                :style="{ width: macroPercentages.carbs + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Fat -->
      <div class="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <div class="flex items-center">
          <div class="p-3 bg-yellow-100 rounded-lg">
            <span class="text-xl">🥑</span>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Fat</p>
            <p class="text-2xl font-bold text-gray-900">{{ Math.round(totalDailyMacros.fat) }}g</p>
            <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
              <div 
                class="bg-yellow-500 h-2 rounded-full" 
                :style="{ width: macroPercentages.fat + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <div class="bg-white rounded-xl shadow-sm">
      <div class="border-b border-gray-200">
        <nav class="flex">
          <button
            @click="activeTab = 'today'"
            class="px-6 py-4 font-medium text-sm border-b-2 transition-colors"
            :class="[
              activeTab === 'today'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            ]"
          >
            Today
          </button>
          <button
            @click="activeTab = 'week'"
            class="px-6 py-4 font-medium text-sm border-b-2 transition-colors"
            :class="[
              activeTab === 'week'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            ]"
          >
            This Week
          </button>
          <button
            @click="activeTab = 'history'"
            class="px-6 py-4 font-medium text-sm border-b-2 transition-colors"
            :class="[
              activeTab === 'history'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            ]"
          >
            History
          </button>
        </nav>
      </div>

      <!-- Tab Content -->
      <div class="p-6">
        <!-- Today Tab -->
        <div v-show="activeTab === 'today'">
          <div v-if="todaysEntries.length === 0" class="text-center py-12">
            <div class="text-6xl mb-4">🥗</div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">No food logged today</h3>
            <p class="text-gray-600 mb-6">Start tracking your nutrition by logging your meals</p>
            <button
              @click="logFood"
              class="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Log Your First Meal
            </button>
          </div>

          <div v-else class="space-y-4">
            <div
              v-for="entry in todaysEntries"
              :key="entry.id"
              class="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer"
              @click="viewEntryDetails(entry)"
            >
              <div class="flex justify-between items-start">
                <div>
                  <div class="flex items-center mb-2">
                    <span class="px-2 py-1 bg-primary-100 text-primary-800 rounded-full text-xs font-medium capitalize mr-2">
                      {{ entry.mealType }}
                    </span>
                    <span class="text-sm text-gray-500">
                      {{ new Date(entry.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }}
                    </span>
                  </div>
                  <h4 class="font-medium text-gray-900 mb-1">
                    {{ entry.foods.map(f => f.name).join(', ') }}
                  </h4>
                  <div class="flex text-sm text-gray-600 space-x-4">
                    <span>{{ entry.totalCalories }} cal</span>
                    <span>P: {{ Math.round(entry.macros.protein) }}g</span>
                    <span>C: {{ Math.round(entry.macros.carbs) }}g</span>
                    <span>F: {{ Math.round(entry.macros.fat) }}g</span>
                  </div>
                </div>
                <button class="text-gray-400 hover:text-gray-600">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Week Tab -->
        <div v-show="activeTab === 'week'">
          <div class="mb-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Weekly Overview</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div class="bg-blue-50 rounded-lg p-4">
                <div class="text-blue-800 font-medium mb-1">Average Daily Calories</div>
                <div class="text-2xl font-bold text-blue-900">
                  {{ Math.round(weeklyEntries.reduce((sum, entry) => sum + entry.totalCalories, 0) / 7) }}
                </div>
              </div>
              <div class="bg-green-50 rounded-lg p-4">
                <div class="text-green-800 font-medium mb-1">Most Logged Meal</div>
                <div class="text-2xl font-bold text-green-900">
                  {{ Object.keys(mealTypeCounts).sort((a, b) => mealTypeCounts[b] - mealTypeCounts[a])[0] || 'None' }}
                </div>
              </div>
              <div class="bg-purple-50 rounded-lg p-4">
                <div class="text-purple-800 font-medium mb-1">Total Entries</div>
                <div class="text-2xl font-bold text-purple-900">{{ weeklyEntries.length }}</div>
              </div>
            </div>
          </div>

          <div class="space-y-3">
            <div
              v-for="entry in weeklyEntries.slice(0, 10)"
              :key="entry.id"
              class="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
            >
              <div>
                <div class="font-medium text-gray-900">{{ formatDate(entry.date.toString()) }}</div>
                <div class="text-sm text-gray-600 capitalize">{{ entry.mealType }}</div>
              </div>
              <div class="text-right">
                <div class="font-medium text-gray-900">{{ entry.totalCalories }} cal</div>
                <div class="text-sm text-gray-600">
                  {{ entry.foods.length }} food{{ entry.foods.length !== 1 ? 's' : '' }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- History Tab -->
        <div v-show="activeTab === 'history'" class="space-y-4">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-semibold text-gray-900">Nutrition History</h3>
            <input
              v-model="selectedDate"
              type="date"
              class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            />
          </div>
          
          <div class="text-center py-8 text-gray-500">
            <p>Filter by date to see historical entries</p>
            <p class="text-sm mt-2">(Feature coming soon)</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="bg-white rounded-xl shadow-sm p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          @click="logFood"
          class="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors"
        >
          <span class="text-2xl mb-2">➕</span>
          <span class="font-medium text-gray-700">Log New Meal</span>
        </button>
        <button
          class="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors opacity-50 cursor-not-allowed"
        >
          <span class="text-2xl mb-2">📊</span>
          <span class="font-medium text-gray-700">View Reports</span>
          <span class="text-xs text-gray-500 mt-1">Coming Soon</span>
        </button>
        <button
          class="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors opacity-50 cursor-not-allowed"
        >
          <span class="text-2xl mb-2">⚙️</span>
          <span class="font-medium text-gray-700">Nutrition Goals</span>
          <span class="text-xs text-gray-500 mt-1">Coming Soon</span>
        </button>
      </div>
    </div>
  </div>
</template>