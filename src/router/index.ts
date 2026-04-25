import { createRouter, createWebHistory } from 'vue-router'
import MainLayout from '@/layouts/MainLayout.vue'

// Auto-import module routes
const moduleRoutes = []

// Import all module route files dynamically
const modules = import.meta.glob('@/modules/*/routes.ts', { eager: true })

Object.entries(modules).forEach(([path, module]) => {
  const moduleName = path.split('/')[3] // Extract module name from path
  const routes = (module as any).default || []
  moduleRoutes.push(...routes)
})

const routes = [
  {
    path: '/',
    component: MainLayout,
    children: [
      {
        path: '',
        redirect: '/workout'
      },
      ...moduleRoutes
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router