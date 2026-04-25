<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useMindfulnessStore } from '../store'
import type { MeditationSession } from '@/types'

const router = useRouter()
const mindfulnessStore = useMindfulnessStore()
const activeTab = ref('overview')
const selectedSessionType = ref('all')

onMounted(() => {
  mindfulnessStore.fetchSessions()
})

// Computed properties for mindfulness analytics
const sessionsByType = computed(() => {
  return mindfulnessStore.sessions.reduce((acc, session) => {
    if (!acc[session.type]) {
      acc[session.type] = []
    }
    acc[session.type].push(session)
    return acc
  }, {} as Record<string, MeditationSession[]>)
})

const sessionStats = computed(() => {
  const totalSessions = mindfulnessStore.sessions.length
  const totalMinutes = mindfulnessStore.sessions.reduce((sum, session) => sum + session.duration, 0)
  const avgDuration = totalSessions > 0 ? Math.round(totalMinutes / totalSessions) : 0
  
  const typeCounts = Object.entries(sessionsByType.value).map(([type, sessions]) => ({
    type,
    count: sessions.length,
    totalMinutes: sessions.reduce((sum, s) => sum + s.duration, 0),
    icon: getSessionTypeInfo(type).icon
  }))
  
  return {
    totalSessions,
    totalMinutes,
    avgDuration,
    typeCounts
  }
})

const currentStreak = computed(() => {
  if (mindfulnessStore.sessions.length === 0) return 0
  
  const sortedSessions = [...mindfulnessStore.sessions]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  
  let streak = 0
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  
  for (let i = 0; i < sortedSessions.length; i++) {
    const sessionDate = new Date(sortedSessions[i].date)
    sessionDate.setHours(0, 0, 0, 0)
    
    const dayDifference = Math.floor((today.getTime() - sessionDate.getTime()) / (1000 * 60 * 60 * 24))
    
    if (dayDifference === streak) {
      streak++
    } else if (dayDifference > streak) {
      break
    }
  }
  
  return streak
})

const getSessionTypeInfo = (type: string) => {
  const info: Record<string, { icon: string; color: string; label: string }> = {
    meditation: { icon: '🧘', color: 'indigo', label: 'Meditation' },
    breathing: { icon: '💨', color: 'blue', label: 'Breathing' },
    yoga: { icon: '🧘‍♀️', color: 'green', label: 'Yoga' },
    stretching: { icon: '🤸', color: 'orange', label: 'Stretching' }
  }
  return info[type] || { icon: '🧠', color: 'gray', label: type }
}

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('en-US', { 
    weekday: 'short', 
    month: 'short', 
    day: 'numeric' 
  })
}

const formatTime = (date: Date) => {
  return new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

const startSession = () => {
  router.push('/mindfulness/session')
}

const viewSessionDetails = (session: MeditationSession) => {
  console.log('Viewing session:', session)
}
</script>

<template>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Mindfulness Dashboard</h1>
        <p class="text-gray-600 mt-1">Track your meditation practice and mental wellness</p>
      </div>
      <button
        @click="startSession"
        class="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors flex items-center"
      >
        <span class="mr-2">+</span>
        Start Session
      </button>
    </div>

    <!-- Stats Overview -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <!-- Total Sessions -->
      <div class="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <div class="flex items-center">
          <div class="p-3 bg-indigo-100 rounded-lg">
            <span class="text-xl">🧘</span>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Total Sessions</p>
            <p class="text-2xl font-bold text-gray-900">{{ sessionStats.totalSessions }}</p>
          </div>
        </div>
      </div>

      <!-- Total Minutes -->
      <div class="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <div class="flex items-center">
          <div class="p-3 bg-blue-100 rounded-lg">
            <span class="text-xl">⏱️</span>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Total Minutes</p>
            <p class="text-2xl font-bold text-gray-900">{{ sessionStats.totalMinutes }}</p>
          </div>
        </div>
      </div>

      <!-- Current Streak -->
      <div class="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <div class="flex items-center">
          <div class="p-3 bg-orange-100 rounded-lg">
            <span class="text-xl">🔥</span>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Current Streak</p>
            <p class="text-2xl font-bold text-gray-900">{{ currentStreak }} days</p>
          </div>
        </div>
      </div>

      <!-- Avg Duration -->
      <div class="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
        <div class="flex items-center">
          <div class="p-3 bg-green-100 rounded-lg">
            <span class="text-xl">⏱️</span>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Avg Duration</p>
            <p class="text-2xl font-bold text-gray-900">{{ sessionStats.avgDuration }} min</p>
          </div>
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
            @click="activeTab = 'sessions'"
            class="px-6 py-4 font-medium text-sm border-b-2 transition-colors"
            :class="[
              activeTab === 'sessions'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            ]"
          >
            Sessions
          </button>
          <button
            @click="activeTab = 'insights'"
            class="px-6 py-4 font-medium text-sm border-b-2 transition-colors"
            :class="[
              activeTab === 'insights'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            ]"
          >
            Insights
          </button>
        </nav>
      </div>

      <!-- Tab Content -->
      <div class="p-6">
        <!-- Overview Tab -->
        <div v-show="activeTab === 'overview'">
          <div v-if="mindfulnessStore.sessions.length === 0" class="text-center py-12">
            <div class="text-6xl mb-4">🧘</div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Start Your Mindfulness Journey</h3>
            <p class="text-gray-600 mb-6">Begin practicing meditation and stress relief techniques</p>
            <button
              @click="startSession"
              class="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Start Your First Session
            </button>
          </div>

          <div v-else class="space-y-6">
            <!-- Session Types Distribution -->
            <div>
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Practice Types</h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div
                  v-for="stat in sessionStats.typeCounts"
                  :key="stat.type"
                  class="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
                >
                  <div class="flex items-center justify-between mb-2">
                    <div class="flex items-center">
                      <span class="text-2xl mr-3">{{ stat.icon }}</span>
                      <span class="font-medium text-gray-900">{{ getSessionTypeInfo(stat.type).label }}</span>
                    </div>
                    <span class="text-sm text-gray-500">{{ stat.count }} sessions</span>
                  </div>
                  <div class="text-sm text-gray-600">
                    {{ stat.totalMinutes }} minutes practiced
                  </div>
                  <div class="w-full bg-gray-200 rounded-full h-2 mt-3">
                    <div 
                      class="bg-primary-500 h-2 rounded-full" 
                      :style="{ width: ((stat.count / sessionStats.totalSessions) * 100) + '%' }"
                    ></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Recent Sessions -->
            <div>
              <h3 class="text-lg font-semibold text-gray-900 mb-4">Recent Sessions</h3>
              <div class="space-y-3">
                <div
                  v-for="session in mindfulnessStore.recentSessions"
                  :key="session.id"
                  class="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
                  @click="viewSessionDetails(session)"
                >
                  <div class="flex items-center">
                    <span class="text-2xl mr-4">{{ getSessionTypeInfo(session.type).icon }}</span>
                    <div>
                      <div class="font-medium text-gray-900">{{ session.title }}</div>
                      <div class="text-sm text-gray-600">
                        {{ formatDate(session.date) }} at {{ formatTime(session.date) }}
                      </div>
                    </div>
                  </div>
                  <div class="text-right">
                    <div class="font-medium text-gray-900">{{ session.duration }} min</div>
                    <div class="text-sm text-gray-500 capitalize">{{ session.type }}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Sessions Tab -->
        <div v-show="activeTab === 'sessions'">
          <div class="mb-6">
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
              <h3 class="text-lg font-semibold text-gray-900">All Sessions</h3>
              <select
                v-model="selectedSessionType"
                class="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Types</option>
                <option value="meditation">Meditation</option>
                <option value="breathing">Breathing</option>
                <option value="yoga">Yoga</option>
                <option value="stretching">Stretching</option>
              </select>
            </div>
          </div>

          <div class="space-y-3">
            <div
              v-for="session in mindfulnessStore.sessions.filter(s => selectedSessionType === 'all' || s.type === selectedSessionType)"
              :key="session.id"
              class="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
            >
              <div class="flex justify-between items-start">
                <div class="flex items-center">
                  <span class="text-3xl mr-4">{{ getSessionTypeInfo(session.type).icon }}</span>
                  <div>
                    <h4 class="font-medium text-gray-900">{{ session.title }}</h4>
                    <p class="text-sm text-gray-600 mt-1">{{ session.description }}</p>
                    <div class="flex items-center mt-2 text-sm text-gray-500">
                      <span class="mr-4">{{ formatDate(session.date) }}</span>
                      <span class="mr-4">{{ formatTime(session.date) }}</span>
                      <span class="capitalize">{{ session.type }}</span>
                    </div>
                  </div>
                </div>
                <div class="text-right">
                  <div class="text-xl font-bold text-gray-900">{{ session.duration }} min</div>
                  <button class="mt-2 text-primary-600 hover:text-primary-700 text-sm">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Insights Tab -->
        <div v-show="activeTab === 'insights'">
          <div class="text-center py-12">
            <div class="text-6xl mb-4">🧠</div>
            <h3 class="text-xl font-semibold text-gray-900 mb-2">Mindfulness Insights</h3>
            <p class="text-gray-600 mb-6">Personalized analytics and recommendations coming soon</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div class="bg-indigo-50 rounded-lg p-4">
                <div class="text-indigo-800 font-medium mb-1">Mood Tracking</div>
                <div class="text-sm text-indigo-600">Monitor stress levels</div>
              </div>
              <div class="bg-green-50 rounded-lg p-4">
                <div class="text-green-800 font-medium mb-1">Progress Analysis</div>
                <div class="text-sm text-green-600">Track improvement</div>
              </div>
              <div class="bg-purple-50 rounded-lg p-4">
                <div class="text-purple-800 font-medium mb-1">Personalized Tips</div>
                <div class="text-sm text-purple-600">AI recommendations</div>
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
          @click="startSession"
          class="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors"
        >
          <span class="text-2xl mb-2">🧘</span>
          <span class="font-medium text-gray-700">Start New Session</span>
        </button>
        <button
          class="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors opacity-50 cursor-not-allowed"
        >
          <span class="text-2xl mb-2">📊</span>
          <span class="font-medium text-gray-700">View Detailed Stats</span>
          <span class="text-xs text-gray-500 mt-1">Coming Soon</span>
        </button>
        <button
          class="flex flex-col items-center p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-primary-400 hover:bg-primary-50 transition-colors opacity-50 cursor-not-allowed"
        >
          <span class="text-2xl mb-2">🔔</span>
          <span class="font-medium text-gray-700">Set Reminders</span>
          <span class="text-xs text-gray-500 mt-1">Coming Soon</span>
        </button>
      </div>
    </div>
  </div>
</template>