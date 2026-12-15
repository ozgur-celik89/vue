import { createRouter, createWebHistory } from 'vue-router'
import Hem from '../views/Hem.vue'
import Fotbollsspelare from '../views/Fotbollsspelare.vue'
import Info from '../views/Info.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'hem', component: Hem },
    { path: '/fotbollsspelare', name: 'fotbollsspelare', component: Fotbollsspelare },
    { path: '/info', name: 'info', component: Info },

  ],
})

export default router
