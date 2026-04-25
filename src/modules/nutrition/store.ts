import { defineStore } from 'pinia'
import type { NutritionEntry, FoodItem } from '@/types'
import { nutritionService } from '@/services/nutritionService'

interface NutritionState {
  entries: NutritionEntry[]
  foods: FoodItem[]
  loading: boolean
  error: string | null
}

export const useNutritionStore = defineStore('nutrition', {
  state: (): NutritionState => ({
    entries: [],
    foods: [],
    loading: false,
    error: null
  }),

  getters: {
    todaysEntries: (state) => {
      const today = new Date().toDateString()
      return state.entries.filter(entry => 
        new Date(entry.date).toDateString() === today
      )
    },
    totalDailyCalories: (state) => {
      return state.entries.reduce((total, entry) => total + entry.totalCalories, 0)
    }
  },

  actions: {
    async fetchEntries() {
      this.loading = true
      try {
        const entries = await nutritionService.getEntries()
        this.entries = entries
      } catch (error) {
        this.error = 'Failed to fetch nutrition entries'
        console.error(error)
      } finally {
        this.loading = false
      }
    },

    async addEntry(entryData: Omit<NutritionEntry, 'id'>) {
      this.loading = true
      try {
        const newEntry = await nutritionService.createEntry(entryData)
        this.entries.push(newEntry)
        return newEntry
      } catch (error) {
        this.error = 'Failed to add nutrition entry'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async updateEntry(id: string, entryData: Partial<NutritionEntry>) {
      this.loading = true
      try {
        const updatedEntry = await nutritionService.updateEntry(id, entryData)
        const index = this.entries.findIndex(e => e.id === id)
        if (index !== -1) {
          this.entries[index] = updatedEntry
        }
        return updatedEntry
      } catch (error) {
        this.error = 'Failed to update nutrition entry'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async deleteEntry(id: string) {
      this.loading = true
      try {
        await nutritionService.deleteEntry(id)
        this.entries = this.entries.filter(e => e.id !== id)
      } catch (error) {
        this.error = 'Failed to delete nutrition entry'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    getEntryById(id: string) {
      return this.entries.find(e => e.id === id)
    },
    
    getEntriesByDate(date: Date) {
      const dateString = date.toDateString()
      return this.entries.filter(entry => 
        new Date(entry.date).toDateString() === dateString
      )
    }
  }
})