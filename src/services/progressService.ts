import ApiService from './ApiService'
import type { ProgressMetric } from '@/types'
import { mockProgressMetrics } from '../modules/progress/mockData'

class ProgressService extends ApiService {
  async getMetrics(): Promise<ProgressMetric[]> {
    await new Promise(resolve => setTimeout(resolve, 500))
    return mockProgressMetrics
  }

  async createMetric(metricData: Omit<ProgressMetric, 'id'>): Promise<ProgressMetric> {
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const newMetric: ProgressMetric = {
      id: `metric_${Date.now()}`,
      ...metricData
    }
    
    mockProgressMetrics.push(newMetric)
    return newMetric
  }

  async updateMetric(id: string, metricData: Partial<ProgressMetric>): Promise<ProgressMetric> {
    await new Promise(resolve => setTimeout(resolve, 600))
    
    const index = mockProgressMetrics.findIndex(m => m.id === id)
    if (index !== -1) {
      mockProgressMetrics[index] = { ...mockProgressMetrics[index], ...metricData }
      return mockProgressMetrics[index]
    }
    
    throw new Error('Metric not found')
  }

  async deleteMetric(id: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 400))
    const index = mockProgressMetrics.findIndex(m => m.id === id)
    if (index !== -1) {
      mockProgressMetrics.splice(index, 1)
    }
  }
}

export const progressService = new ProgressService()