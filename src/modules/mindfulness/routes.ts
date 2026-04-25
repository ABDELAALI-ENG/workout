import type { ModuleRoute } from '@/types'

const routes: ModuleRoute[] = [
  {
    path: '/mindfulness',
    name: 'MindfulnessDashboard',
    component: () => import('./views/Dashboard.vue'),
    meta: {
      title: 'Mindfulness Dashboard'
    }
  },
  {
    path: '/mindfulness/session',
    name: 'StartSession',
    component: () => import('./views/Session.vue'),
    meta: {
      title: 'Meditation Session'
    }
  }
]

export default routes