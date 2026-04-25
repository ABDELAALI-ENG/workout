import type { ModuleRoute } from '@/types'

const routes: ModuleRoute[] = [
  {
    path: '/nutrition',
    name: 'NutritionDashboard',
    component: () => import('./views/Dashboard.vue'),
    meta: {
      title: 'Nutrition Dashboard'
    }
  },
  {
    path: '/nutrition/log',
    name: 'LogFood',
    component: () => import('./views/LogFood.vue'),
    meta: {
      title: 'Log Food'
    }
  }
]

export default routes