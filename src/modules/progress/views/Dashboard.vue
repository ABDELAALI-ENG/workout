<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useProgressStore } from '../store'
import type { ProgressMetric } from '@/types'

const router = useRouter()
const progressStore = useProgressStore()
const activeTab = ref('overview')
const selectedMetricType = ref('all')
const dateRange = ref('30') // days

onMounted(() => {
  progressStore.fetchMetrics()
})

// Computed properties for data analysis
const filteredMetrics = computed(() => {
  let metrics = [...progressStore.metrics]
  
  // Filter by metric type
  if (selectedMetricType.value !== 'all') {
    metrics = metrics.filter(m => m.type === selectedMetricType.value)
  }
  
  // Filter by date range
  const cutoffDate = new Date()
  cutoffDate.setDate(cutoffDate.getDate() - parseInt(dateRange.value))
  metrics = metrics.filter(m => new Date(m.date) >= cutoffDate)
  
  return metrics.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
})

const metricsByType = computed(() => {
  return progressStore.metrics.reduce((acc, metric) => {
    if (!acc[metric.type]) {
      acc[metric.type] = []
    }
    acc[metric.type].push(metric)
    return acc
  }, {} as Record<string, ProgressMetric[]>)
})

const latestMetrics = computed(() => {
  const latest: Record<string, ProgressMetric> = {}
  progressStore.metrics.forEach(metric => {
    if (!latest[metric.type] || new Date(metric.date) > new Date(latest[metric.type].date)) {
      latest[metric.type] = metric
    }
  })
  return latest
})

const getTrend = (type: string) => {
  const metrics = metricsByType.value[type] || []
  if (metrics.length < 2) return 'neutral'
  
  const sorted = [...metrics].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
  const first = sorted[0].value
  const last = sorted[sorted.length - 1].value
  
  if (last > first) return 'up'
  if (last < first) return 'down'
  return 'neutral'
}

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case 'up': return '↗️'
    case 'down': return '↘️'
    default: return '➡️'
  }
}

const getMetricTypeInfo = (type: string) => {
  const info: Record<string, { icon: string; color: string; label: string }> = {
    weight: { icon: '⚖️', color: 'blue', label: 'Weight' },
    bodyFat: { icon: '💧', color: 'green', label: 'Body Fat' },
    muscleMass: { icon: '💪', color: 'purple', label: 'Muscle Mass' },
    waist: { icon: '📏', color: 'yellow', label: 'Waist' },
    benchPress: { icon: '🏋️', color: 'red', label: 'Bench Press' },
    squat: { icon: '🦵', color: 'orange', label: 'Squat' }
  }
  return info[type] || { icon: '📊', color: 'gray', label: type }
}

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('en-US', { 
    month: 'short', 
    day: 'numeric' 
  })
}

const addMetric = () => {
  router.push('/progress/add')
}

const viewMetricHistory = (type: string) => {
  selectedMetricType.value = type
  activeTab.value = 'history'
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Progress Dashboard</h1>
        <p class="text-gray-600 mt-1">Track your fitness journey and monitor improvements</p>
      </div>
      <button
        @click="addMetric"
        class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center"
      >
        <span class="mr-2">+</span>
        Add Metric
      </button>
    </div>

    <!-- Quick Stats Overview -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div 
        v-for="(metric, type) in latestMetrics" 
        :key="type"
        class="bg-white rounded-xl shadow-sm p-5 border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
        @click="viewMetricHistory(type)"
      >
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center">
            <span class="text-2xl mr-3">{{ getMetricTypeInfo(type).icon }}</span>
            <div>
              <p class="text-sm font-medium text-gray-600">{{ getMetricTypeInfo(type).label }}</p>
              <p class="text-xl font-bold text-gray-900">{{ metric.value }}{{ metric.unit }}</p>
            </div>
          </div>
          <div class="text-2xl">{{ getTrendIcon(getTrend(type)) }}</div>
        </div>
        <div class="text-xs text-gray-500">
          Last updated: {{ formatDate(metric.date) }}
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <div class="bg-white rounded-xl shadow-sm">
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
          <button
            @click="activeTab = 'analytics'"
            class="px-6 py-4 font-medium text-sm border-b-2 transition-colors"
            :class="[
              activeTab === 'analytics'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            ]"
          >
            Analytics
          </button>
        </nav>
      </div>

      <!-- Tab Content -->
      <div class="p-6">
        <!-- Overview Tab -->
        <div v-show="activeTab === 'overview'">
          <div v-if="progressStore.metrics.length === 0" class="text-center py-12">
            <div class="text-6xl mb-4">📊</div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">No progress tracked yet</h3>
            <p class="text-gray-600 mb-6">Start monitoring your fitness journey by adding your first metric</p>
            <button
              @click="addMetric"
              class="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Add Your First Metric
            </button>
          </div>

          <div v-else class="space-y-6">
            <!-- Metric Categories -->
            <div>
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Metric Categories</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div
                  v-for="(metrics, type) in metricsByType"
                  :key="type"
                  class="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer"
                  @click="viewMetricHistory(type)"
                >
                  <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center">
                      <span class="text-xl mr-2">{{ getMetricTypeInfo(type).icon }}</span>
                      <span class="font-medium text-gray-900">{{ getMetricTypeInfo(type).label }}</span>
                    </div>
                    <span class="text-sm text-gray-500">{{ metrics.length }} entries</span>
                  </div>
                  <div class="text-sm text-gray-600">
                    Latest: {{ metrics[0]?.value }}{{ metrics[0]?.unit }}
                  </div>
                  <div class="flex items-center mt-2 text-sm">
                    <span class="mr-2">Trend:</span>
                    <span :class="[
                      getTrend(type) === 'up' ? 'text-green-600' :
                      getTrend(type) === 'down' ? 'text-red-600' : 'text-gray-600'
                    ]">
                      {{ getTrendIcon(getTrend(type)) }}
                      {{ getTrend(type) === 'up' ? 'Improving' : getTrend(type) === 'down' ? 'Declining' : 'Stable' }}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Recent Activity -->
            <div>
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div class="space-y-3">
                <div
                  v-for="metric in progressStore.recentMetrics"
                  :key="metric.id"
                  class="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div class="flex items-center">
                    <span class="text-xl mr-3">{{ getMetricTypeInfo(metric.type).icon }}</span>
                    <div>
                      <div class="font-medium text-gray-900">{{ getMetricTypeInfo(metric.type).label }}</div>
                      <div class="text-sm text-gray-600">{{ formatDate(metric.date) }}</div>
                    </div>
                  </div>
                  <div class="text-right">
                    <div class="font-medium text-gray-900">{{ metric.value }}{{ metric.unit }}</div>
                    <div class="text-sm text-gray-500">{{ metric.type }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- History Tab -->
        <div v-show="activeTab === 'history'">
          <div class="mb-6">
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
              <h3 class="text-lg font-semibold text-gray-900">Metric History</h3>
              <div class="flex flex-wrap gap-2">
                <select
                  v-model="selectedMetricType"
                  class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="all">All Metrics</option>
                  <option value="weight">Weight</option>
                  <option value="bodyFat">Body Fat</option>
                  <option value="muscleMass">Muscle Mass</option>
                  <option value="waist">Waist</option>
                  <option value="benchPress">Bench Press</option>
                  <option value="squat">Squat</option>
                </select>
                <select
                  v-model="dateRange"
                  class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="7">Last 7 days</option>
                  <option value="30">Last 30 days</option>
                  <option value="90">Last 90 days</option>
                  <option value="365">Last year</option>
                </select>
              </div>
            </div>
          </div>

          <div v-if="filteredMetrics.length === 0" class="text-center py-8 text-gray-500">
            <p>No metrics found for the selected filters</p>
          </div>

          <div v-else class="space-y-3">
            <div
              v-for="metric in filteredMetrics"
              :key="metric.id"
              class="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div class="flex items-center">
                <span class="text-2xl mr-4">{{ getMetricTypeInfo(metric.type).icon }}</span>
                <div>
                  <div class="font-medium text-gray-900">{{ getMetricTypeInfo(metric.type).label }}</div>
                  <div class="text-sm text-gray-600">
                    {{ formatDate(metric.date) }} • {{ metric.type }}
                  </div>
                </div>
              </div>
              <div class="text-right">
                <div class="text-xl font-bold text-gray-900">{{ metric.value }}{{ metric.unit }}</div>
                <div class="text-sm text-gray-500">
                  Entry #{{ progressStore.metrics.filter(m => m.type === metric.type).indexOf(metric) + 1 }}
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Analytics Tab -->
        <div v-show="activeTab === 'analytics'">
          <div class="text-center py-12">
            <div class="text-6xl mb-4">📈</div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Advanced Analytics</h3>
            <p class="text-gray-600 mb-6">Detailed charts and insights coming soon</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div class="bg-blue-50 rounded-lg p-4">
                <div class="text-blue-800 font-medium mb-1">Progress Charts</div>
                <div class="text-sm text-blue-600">Visualize your trends</div>
              </div>
              <div class="bg-green-50 rounded-lg p-4">
                <div class="text-green-800 font-medium mb-1">Goal Tracking</div>
                <div class="text-sm text-green-600">Set and monitor targets</div>
              </div>
              <div class="bg-purple-50 rounded-lg p-4">
                <div class="text-purple-800 font-medium mb-1">Insights</div>
                <div class="text-sm text-purple-600">AI-powered recommendations</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Quick Actions -->
    <div class="bg-white rounded-xl shadow-sm p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button
          @click="addMetric"
          class="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors"
        >
          <span class="text-2xl mb-2">➕</span>
          <span class="font-medium text-gray-700">Add New Metric</span>
        </button>
        <button
          class="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors opacity-50 cursor-not-allowed"
        >
          <span class="text-2xl mb-2">🎯</span>
          <span class="font-medium text-gray-700">Set Goals</span>
          <span class="text-xs text-gray-500 mt-1">Coming Soon</span>
        </button>
        <button
          class="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors opacity-50 cursor-not-allowed"
        >
          <span class="text-2xl mb-2">📅</span>
          <span class="font-medium text-gray-700">Export Data</span>
          <span class="text-xs text-gray-500 mt-1">Coming Soon</span>
        </button>
      </div>
    </div>
  </div>
</template>