import { createRouter, createWebHashHistory } from 'vue-router'
import LandingView from '../views/LandingView.vue'

const routes = [
  {
    path: '/',
    name: 'landing',
    component: LandingView
  },
  {
    path: '/pm',
    name: 'pm',
    component: () => import(/* webpackChunkName: "pm" */ '../views/PMView.vue')
  },
  {
    path: '/developer',
    name: 'developer',
    component: () => import(/* webpackChunkName: "developer" */ '../views/HomeView.vue')
  },
  {
    path: '/guide',
    name: 'guide',
    component: () => import(/* webpackChunkName: "guide" */ '../views/GuideView.vue')
  },
  {
    path: '/settings',
    name: 'settings',
    component: () => import(/* webpackChunkName: "settings" */ '../views/SettingsView.vue')
  },
  {
    path: '/troubleshooting',
    name: 'troubleshooting',
    component: () => import(/* webpackChunkName: "troubleshooting" */ '../views/TroubleshootingView.vue')
  },
  {
    path: '/about',
    name: 'about',
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
