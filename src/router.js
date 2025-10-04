import { createMemoryHistory, createRouter } from 'vue-router'

import HomeView from './pages/HomeView.vue'
import AboutView from './pages/AboutView.vue'
import WebView from './pages/WebView.vue' 

const routes = [
  { path: '/', component: HomeView },
  { path: '/about', component: AboutView },
  { path: '/web', component: WebView },
  
]

const router = createRouter({
  history: createMemoryHistory(), 
  routes,
})

export default router