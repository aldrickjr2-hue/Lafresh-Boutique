import { createRouter, createWebHistory } from 'vue-router'

import Login from './components/Login.vue'
import Panier from './components/Panier.vue'
import Alimentation from './components/Alimentation.vue'
import Vetements from './components/Vetements.vue'
import Register from './components/Register.vue'
const routes = [
  { path: '/', name: 'Login', component: Login },

  // Lazy loading correct
  {
    path: '/Panier',
    name: 'Panier',
    component: () => import('./components/Panier.vue')
  },

  { path: '/alimentation', name: 'Alimentation', component: Alimentation },
  { path: '/vetements', name: 'Vetements', component: Vetements },
  { path: '/register', name: 'Register', component: Register }
]

export const router = createRouter({
  history: createWebHistory(),
  routes
})