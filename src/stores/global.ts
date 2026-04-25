import { defineStore } from 'pinia'
import type { User } from '@/types'

interface GlobalState {
  user: User | null
  isAuthenticated: boolean
  loading: boolean
  theme: 'light' | 'dark'
}

export const useGlobalStore = defineStore('global', {
  state: (): GlobalState => ({
    user: null,
    isAuthenticated: false,
    loading: false,
    theme: 'light'
  }),

  getters: {
    userName: (state) => state.user?.name || 'Guest',
    userInitials: (state) => {
      if (!state.user?.name) return 'G'
      return state.user.name
        .split(' ')
        .map(name => name[0])
        .join('')
        .toUpperCase()
    }
  },

  actions: {
    setUser(user: User) {
      this.user = user
      this.isAuthenticated = true
    },

    logout() {
      this.user = null
      this.isAuthenticated = false
    },

    setLoading(loading: boolean) {
      this.loading = loading
    },

    toggleTheme() {
      this.theme = this.theme === 'light' ? 'dark' : 'light'
      document.documentElement.classList.toggle('dark', this.theme === 'dark')
    },

    async initializeApp() {
      this.setLoading(true)
      try {
        // Simulate auth check
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        // Mock user data
        const mockUser: User = {
          id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          fitnessLevel: 'intermediate',
          goals: ['strength', 'endurance']
        }
        
        this.setUser(mockUser)
      } catch (error) {
        console.error('Failed to initialize app:', error)
      } finally {
        this.setLoading(false)
      }
    }
  }
})