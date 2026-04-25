import { defineStore } from 'pinia'
import type { ProgressMetric } from '@/types'
import { progressService } from '@/services/progressService'

interface ProgressState {
  metrics: ProgressMetric[]
  loading: boolean
  error: string | null
}

export const useProgressStore = defineStore('progress', {
  state: (): ProgressState => ({
    metrics: [],
    loading: false,
    error: null
  }),

  getters: {
    recentMetrics: (state) => {
      return state.metrics
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 10)
    },
    
    weightHistory: (state) => {
      return state.metrics
        .filter(m => m.type === 'weight')
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    },
    
    metricsByType: (state) => {
      return state.metrics.reduce((acc, metric) => {
        if (!acc[metric.type]) {
          acc[metric.type] = []
        }
        acc[metric.type].push(metric)
        return acc
      }, {} as Record<string, ProgressMetric[]>)
    },
    
    latestMetrics: (state) => {
      const latest: Record<string, ProgressMetric> = {}
      state.metrics.forEach(metric => {
        if (!latest[metric.type] || new Date(metric.date) > new Date(latest[metric.type].date)) {
          latest[metric.type] = metric
        }
      })
      return latest
    },
    
    metricTrends: (state) => {
      const trends: Record<string, 'up' | 'down' | 'neutral'> = {}
      const metricsByType = state.metrics.reduce((acc, metric) => {
        if (!acc[metric.type]) {
          acc[metric.type] = []
        }
        acc[metric.type].push(metric)
        return acc
      }, {} as Record<string, ProgressMetric[]>)
      
      Object.entries(metricsByType).forEach(([type, metrics]) => {
        if (metrics.length < 2) {
          trends[type] = 'neutral'
          return
        }
        
        const sorted = [...metrics].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
        const first = sorted[0].value
        const last = sorted[sorted.length - 1].value
        
        if (last > first) trends[type] = 'up'
        else if (last < first) trends[type] = 'down'
        else trends[type] = 'neutral'
      })
      
      return trends
    },
    
    totalMetricsCount: (state) => {
      return state.metrics.length
    },
    
    uniqueMetricTypes: (state) => {
      return [...new Set(state.metrics.map(m => m.type))]
    }
  },

  actions: {
    async fetchMetrics() {
      this.loading = true
      try {
        const metrics = await progressService.getMetrics()
        this.metrics = metrics
      } catch (error) {
        this.error = 'Failed to fetch progress metrics'
        console.error(error)
      } finally {
        this.loading = false
      }
    },

    async addMetric(metricData: Omit<ProgressMetric, 'id'>) {
      this.loading = true
      try {
        const newMetric = await progressService.createMetric(metricData)
        this.metrics.push(newMetric)
        return newMetric
      } catch (error) {
        this.error = 'Failed to add metric'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async updateMetric(id: string, metricData: Partial<ProgressMetric>) {
      this.loading = true
      try {
        const updatedMetric = await progressService.updateMetric(id, metricData)
        const index = this.metrics.findIndex(m => m.id === id)
        if (index !== -1) {
          this.metrics[index] = updatedMetric
        }
        return updatedMetric
      } catch (error) {
        this.error = 'Failed to update metric'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    async deleteMetric(id: string) {
      this.loading = true
      try {
        await progressService.deleteMetric(id)
        this.metrics = this.metrics.filter(m => m.id !== id)
      } catch (error) {
        this.error = 'Failed to delete metric'
        throw error
      } finally {
        this.loading = false
      }
    },
    
    getMetricById(id: string) {
      return this.metrics.find(m => m.id === id)
    },
    
    getMetricsByType(type: string) {
      return this.metrics.filter(m => m.type === type)
        .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    },
    
    getMetricsByDateRange(startDate: Date, endDate: Date) {
      return this.metrics.filter(m => {
        const metricDate = new Date(m.date)
        return metricDate >= startDate && metricDate <= endDate
      }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
    }
  }
})