import type { ModuleRoute } from '@/types'

const routes: ModuleRoute[] = [
  {
    path: '/workout',
    name: 'WorkoutDashboard',
    component: () => import('./views/Dashboard.vue'),
    meta: {
      title: 'Workout Dashboard'
    }
  },
  {
    path: '/workout/create',
    name: 'CreateWorkout',
    component: () => import('./views/CreateWorkout.vue'),
    meta: {
      title: 'Create Workout'
    }
  },
  {
    path: '/workout/:id',
    name: 'WorkoutDetail',
    component: () => import('./views/WorkoutDetail.vue'),
    meta: {
      title: 'Workout Details'
    }
  }
]

export default routes