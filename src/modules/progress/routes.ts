import type { ModuleRoute } from '@/types'

const routes: ModuleRoute[] = [
  {
    path: '/progress',
    name: 'ProgressDashboard',
    component: () => import('./views/Dashboard.vue'),
    meta: {
      title: 'Progress Dashboard'
    }
  },
  {
    path: '/progress/add',
    name: 'AddMetric',
    component: () => import('./views/AddMetric.vue'),
    meta: {
      title: 'Add Metric'
    }
  }
]

export default routes