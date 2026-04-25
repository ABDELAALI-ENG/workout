import type { ProgressMetric } from '@/types'

export const mockProgressMetrics: ProgressMetric[] = [
  {
    id: 'pm1',
    date: new Date('2024-01-01'),
    type: 'weight',
    value: 75.5,
    unit: 'kg'
  },
  {
    id: 'pm2',
    date: new Date('2024-01-08'),
    type: 'weight',
    value: 74.8,
    unit: 'kg'
  },
  {
    id: 'pm3',
    date: new Date('2024-01-15'),
    type: 'weight',
    value: 74.2,
    unit: 'kg'
  },
  {
    id: 'pm4',
    date: new Date('2024-01-01'),
    type: 'bodyFat',
    value: 18.5,
    unit: '%'
  },
  {
    id: 'pm5',
    date: new Date('2024-01-15'),
    type: 'bodyFat',
    value: 17.8,
    unit: '%'
  },
  {
    id: 'pm6',
    date: new Date('2024-01-01'),
    type: 'benchPress',
    value: 80,
    unit: 'kg'
  },
  {
    id: 'pm7',
    date: new Date('2024-01-15'),
    type: 'benchPress',
    value: 85,
    unit: 'kg'
  },
  {
    id: 'pm8',
    date: new Date('2024-01-01'),
    type: 'squat',
    value: 100,
    unit: 'kg'
  },
  {
    id: 'pm9',
    date: new Date('2024-01-15'),
    type: 'squat',
    value: 110,
    unit: 'kg'
  },
  {
    id: 'pm10',
    date: new Date('2024-01-01'),
    type: 'waist',
    value: 85,
    unit: 'cm'
  },
  {
    id: 'pm11',
    date: new Date('2024-01-15'),
    type: 'waist',
    value: 83,
    unit: 'cm'
  }
]