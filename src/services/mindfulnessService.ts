import ApiService from './ApiService'
import type { MeditationSession } from '@/types'
import { mockSessions } from '../modules/mindfulness/mockData'

class MindfulnessService extends ApiService {
  async getSessions(): Promise<MeditationSession[]> {
    await new Promise(resolve => setTimeout(resolve, 500))
    return mockSessions
  }

  async createSession(sessionData: Omit<MeditationSession, 'id' | 'date'>): Promise<MeditationSession> {
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const newSession: MeditationSession = {
      id: `session_${Date.now()}`,
      date: new Date(),
      ...sessionData
    }
    
    mockSessions.push(newSession)
    return newSession
  }

  async updateSession(id: string, sessionData: Partial<MeditationSession>): Promise<MeditationSession> {
    await new Promise(resolve => setTimeout(resolve, 600))
    
    const index = mockSessions.findIndex(s => s.id === id)
    if (index !== -1) {
      mockSessions[index] = { ...mockSessions[index], ...sessionData }
      return mockSessions[index]
    }
    
    throw new Error('Session not found')
  }

  async deleteSession(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 400))
    const index = mockSessions.findIndex(s => s.id === id)
    if (index !== -1) {
      mockSessions.splice(index, 1)
    }
  }
}

export const mindfulnessService = new MindfulnessService()