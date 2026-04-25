import type { ModuleRoute } from '@/types'

const routes: ModuleRoute[] = [
  {
    path: '/community',
    name: 'CommunityDashboard',
    component: () => import('./views/Dashboard.vue'),
    meta: {
      title: 'Community Dashboard'
    }
  },
  {
    path: '/community/post',
    name: 'CreatePost',
    component: () => import('./views/CreatePost.vue'),
    meta: {
      title: 'Create Post'
    }
  }
]

export default routes