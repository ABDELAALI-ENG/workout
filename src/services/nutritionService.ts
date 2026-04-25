import ApiService from './ApiService'
import type { NutritionEntry, FoodItem } from '@/types'
import { mockNutritionEntries, mockFoods } from '../modules/nutrition/mockData'

class NutritionService extends ApiService {
  async getEntries(): Promise<NutritionEntry[]> {
    await new Promise(resolve => setTimeout(resolve, 500))
    return mockNutritionEntries
  }

  async getFoods(): Promise<FoodItem[]> {
    await new Promise(resolve => setTimeout(resolve, 300))
    return mockFoods
  }

  async createEntry(entryData: Omit<NutritionEntry, 'id'>): Promise<NutritionEntry> {
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const newEntry: NutritionEntry = {
      id: `entry_${Date.now()}`,
      ...entryData
    }
    
    mockNutritionEntries.push(newEntry)
    return newEntry
  }

  async updateEntry(id: string, entryData: Partial<NutritionEntry>): Promise<NutritionEntry> {
    await new Promise(resolve => setTimeout(resolve, 600))
    
    const index = mockNutritionEntries.findIndex(e => e.id === id)
    if (index !== -1) {
      mockNutritionEntries[index] = { ...mockNutritionEntries[index], ...entryData }
      return mockNutritionEntries[index]
    }
    
    throw new Error('Entry not found')
  }

  async deleteEntry(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 400))
    const index = mockNutritionEntries.findIndex(e => e.id === id)
    if (index !== -1) {
      mockNutritionEntries.splice(index, 1)
    }
  }
}

export const nutritionService = new NutritionService()