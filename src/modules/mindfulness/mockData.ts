import type { MeditationSession } from '@/types'

export const mockSessions: MeditationSession[] = [
  {
    id: 'ms1',
    date: new Date('2024-01-15'),
    duration: 10,
    type: 'meditation',
    title: 'Morning Mindfulness',
    description: 'Started the day with 10 minutes of mindful breathing'
  },
  {
    id: 'ms2',
    date: new Date('2024-01-14'),
    duration: 15,
    type: 'breathing',
    title: 'Deep Breathing Exercise',
    description: 'Focused breathing session to reduce stress'
  },
  {
    id: 'ms3',
    date: new Date('2024-01-13'),
    duration: 20,
    type: 'yoga',
    title: 'Evening Yoga Flow',
    description: 'Gentle yoga stretches to relax muscles'
  },
  {
    id: 'ms4',
    date: new Date('2024-01-12'),
    duration: 5,
    type: 'meditation',
    title: 'Quick Centering',
    description: 'Brief meditation to reset focus'
  },
  {
    id: 'ms5',
    date: new Date('2024-01-11'),
    duration: 12,
    type: 'stretching',
    title: 'Desk Stretch Routine',
    description: 'Simple stretches to relieve tension from sitting'
  }
]