import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RoomView from '../views/RoomView.vue'
import AboutView from '../views/AboutView.vue'
import ContactView from '../views/ContactView.vue'
import RoomDetailView from '@/views/RoomDetailView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
      meta: {
        title: 'Home',
      }
    },
    {
      path: '/room',
      name: 'room',
      component: RoomView,
      meta: {
        title: 'Room',
      }
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
      meta: {
        title: 'About',
      }
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactView,
      meta: {
        title: 'Contact',
      }
    },
    {
      path: '/roomdetail',
      name: 'roomdetail',
      component: RoomDetailView,
      meta: {
        title: 'RoomDetail',
      }
    }
  ],
})

router.afterEach((to) => {
  document.title = to.meta.title
})

export default router
