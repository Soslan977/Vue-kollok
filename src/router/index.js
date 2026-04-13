import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import BookingFormView from '@/views/BookingFormView.vue'

const routes = [
  {
    path: '/',
    component: HomeView,
  },
  {
    path: '/add',
    component: BookingFormView,
  },
  {
    path: '/edit/:id',
    component: BookingFormView,
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
