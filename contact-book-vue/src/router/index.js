import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import AddContactView from '@/views/AddContactView.vue'
import EditContactView from '@/views/EditContactView.vue'
import ContactDetailsView from '@/views/ContactDetailsView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/add', component: AddContactView },
  { path: '/edit/:id', component: EditContactView },
  { path: '/contact/:id', component: ContactDetailsView }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
