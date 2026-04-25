<script setup lang="ts">
import { ref } from 'vue'
import { RouterView, useRoute } from 'vue-router'

interface MenuItem {
  id: string
  name: string
  icon: string
  path: string
}

const route = useRoute()
const sidebarOpen = ref(false)

const menuItems: MenuItem[] = [
  {
    id: 'workout',
    name: 'Workout',
    icon: '🏋️',
    path: '/workout'
  },
  {
    id: 'nutrition',
    name: 'Nutrition',
    icon: '🥗',
    path: '/nutrition'
  },
  {
    id: 'progress',
    name: 'Progress',
    icon: '📊',
    path: '/progress'
  },
  {
    id: 'mindfulness',
    name: 'Mindfulness',
    icon: '🧘',
    path: '/mindfulness'
  },
  {
    id: 'community',
    name: 'Community',
    icon: '👥',
    path: '/community'
  }
]

const isActive = (path: string) => {
  return route.path.startsWith(path)
}

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}
</script>

<template>
  <div class="flex h-screen bg-gray-50">
    <!-- Mobile sidebar overlay -->
    <div 
      v-if="sidebarOpen" 
      class="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
      @click="sidebarOpen = false"
    ></div>

    <!-- Sidebar -->
    <aside 
      class="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0"
      :class="{ '-translate-x-full': !sidebarOpen }"
    >
      <div class="flex items-center justify-between p-4 border-b">
        <h1 class="text-xl font-bold text-primary-600">Fitness Super App</h1>
        <button 
          @click="toggleSidebar"
          class="lg:hidden text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>
      
      <nav class="mt-6">
        <div class="px-4 space-y-2">
          <router-link
            v-for="item in menuItems"
            :key="item.id"
            :to="item.path"
            @click="sidebarOpen = false"
            class="flex items-center px-4 py-3 rounded-lg transition-colors"
            :class="[
              isActive(item.path) 
                ? 'bg-primary-100 text-primary-700 border-r-4 border-primary-500' 
                : 'text-gray-700 hover:bg-gray-100'
            ]"
          >
            <span class="text-xl mr-3">{{ item.icon }}</span>
            <span class="font-medium">{{ item.name }}</span>
          </router-link>
        </div>
      </nav>
    </aside>

    <!-- Main content -->
    <div class="flex-1 flex flex-col overflow-hidden lg:ml-0">
      <!-- Top navbar -->
      <header class="bg-white shadow-sm border-b">
        <div class="flex items-center justify-between px-4 py-3">
          <div class="flex items-center">
            <button 
              @click="toggleSidebar"
              class="lg:hidden mr-4 text-gray-500 hover:text-gray-700"
            >
              ☰
            </button>
            <h2 class="text-lg font-semibold text-gray-800 capitalize">
              {{ route.meta?.title || 'Dashboard' }}
            </h2>
          </div>
          
          <div class="flex items-center space-x-4">
            <button class="p-2 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100">
              🔔
            </button>
            <button class="p-2 text-gray-500 hover:text-gray-700 rounded-full hover:bg-gray-100">
              👤
            </button>
          </div>
        </div>
      </header>

      <!-- Page content -->
      <main class="flex-1 overflow-y-auto p-4 md:p-6">
        <RouterView />
      </main>
    </div>
  </div>
</template>