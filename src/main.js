import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import Home from './pages/Home.vue'
import Bank from './pages/Bank.vue'
import Clans from './pages/Clans.vue'
import ClanDetails from './pages/ClanDetails.vue'
import Profile from './pages/Profile.vue'
import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  { path: '/', component: Home },
  { path: '/bank', component: Bank },
  { path: '/clans', component: Clans },
  { path: '/clan/:id', component: ClanDetails },
  { path: '/profile', component: Profile },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

createApp(App).use(router).mount('#app')
