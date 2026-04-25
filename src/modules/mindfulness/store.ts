import { defineStore } from 'pinia'
import type { MeditationSession } from '@/types'
import { mindfulnessService } from '@/services/mindfulnessService'

interface MindfulnessState {
  sessions: MeditationSession[]
  currentSession: MeditationSession | null
  loading: boolean
  error: string | null
}

export const useMindfulnessStore = defineStore('mindfulness', {
  state: (): MindfulnessState => ({
    sessions: [],
    currentSession: null,
    loading: false,
    error: null
  }),

  getters: {
    recentSessions: (state) => {
      return state.sessions
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5)
    },
    totalMinutes: (state) => {
      return state.sessions.reduce((total, session) => total + session.duration, 0)
    }
  },

  actions: {
    async fetchSessions() {
      this.loading = true
      try {
        const sessions = await mindfulnessService.getSessions()
        this.sessions = sessions
      } catch (error) {
        this.error = 'Failed to fetch sessions'
        console.error(error)
      } finally {
        this.loading = false
      }
    },

    async startSession(sessionData: Omit<MeditationSession, 'id' | 'date'>) {
      this.loading = true
      try {
        const newSession = await mindfulnessService.createSession(sessionData)
        this.sessions.push(newSession)
        this.currentSession = newSession
        return newSession
      } catch (error) {
        this.error = 'Failed to start session'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async updateSession(id: string, sessionData: Partial<MeditationSession>) {
      this.loading = true
      try {
        const updatedSession = await mindfulnessService.updateSession(id, sessionData)
        const index = this.sessions.findIndex(s => s.id === id)
        if (index !== -1) {
          this.sessions[index] = updatedSession
        }
        return updatedSession
      } catch (error) {
        this.error = 'Failed to update session'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async deleteSession(id: string) {
      this.loading = true
      try {
        await mindfulnessService.deleteSession(id)
        this.sessions = this.sessions.filter(s => s.id !== id)
        if (this.currentSession?.id === id) {
          this.currentSession = null
        }
      } catch (error) {
        this.error = 'Failed to delete session'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    getSessionById(id: string) {
      return this.sessions.find(s => s.id === id)
    },
    
    getSessionsByType(type: string) {
      return this.sessions.filter(s => s.type === type)
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    },
    
    getSessionsByDateRange(startDate: Date, endDate: Date) {
      return this.sessions.filter(s => {
        const sessionDate = new Date(s.date)
        return sessionDate >= startDate && sessionDate <= endDate
      }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    }
  }
})