import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '../views/HomeView.vue'; 
import LoginView from '../views/LoginView.vue'; 
import RegisterView from '../views/RegisterView.vue'; 
import DashboardComponent from '../components/DashboardComponent.vue';
import FellowshipsView from '../views/FellowshipsView.vue';
import MonstersView from '../views/MonstersView.vue';

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView, 
    meta: {
      requiresAuth: false
    }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView, 
    meta: {
      requiresAuth: false
    }
  },
  {
    path: '/register',
    name: 'register',
    component: RegisterView, 
    meta: {
      requiresAuth: false
    }
  },
  {
    path: '/dashboard', 
    name: 'dashboard',
    component: DashboardComponent, 
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/fellowships',
    name: 'fellowships',
    component: FellowshipsView,
    meta: {
      requiresAuth: true
    }
  },
  {
    path: '/monsters',
    name: 'monsters',
    component: MonstersView,
    meta: {
      requiresAuth: true
    }
  },
 
  {
    path: '/:catchAll(.*)', 
    name: 'notFound',
    component: () => import('../views/NotFoundView.vue') 
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes: routes
});


router.beforeEach((to) => {
  const currentToken = localStorage.getItem('authToken'); 

  const requiresAuth = to.matched.some(x => x.meta.requiresAuth);

  if (requiresAuth && !currentToken) {
    
    return { name: "login" };
  }
  
});

export default router;