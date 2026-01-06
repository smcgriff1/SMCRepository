<template>
  <Header @toggle-auth="toggleAuthModal" @logout="logout" :isLoggedIn="isLoggedIn" />
  <main class="landing-content">
    <router-view @open-auth-modal="handleOpenAuth" @login-success="handleLoginSuccess" @signup-success="handleAuthSuccess" :user="loggedInUserData" @logout="logout">
      
    </router-view>
   

    <div v-if="showAuthModal" class="auth-modal">
      <LoginForm v-if="isLoginActive" @login-success="handleLoginSuccess" />
      <SignupForm v-else @signup-success="handleAuthSuccess" /> <div class="auth-switch"> 
      <button @click="isLoginActive = true" :class="{ active: isLoginActive }">Login</button>
      <button @click="isLoginActive = false" :class="{ active: !isLoginActive}">Sign up</button>
    </div>
    <button @click="toggleAuthModal" class="close-button">Close</button>
  </div>
  </main>
  <FooterComponent />
</template>

<script>
import Header from './components/Header.vue';
import FooterComponent from './components/FooterComponent.vue';
import SignupForm from './components/SignupForm.vue';
import LoginForm from './components/LoginForm.vue';
import { useRouter } from 'vue-router';


export default {
  components: {
    Header,
    FooterComponent,
    SignupForm,
    LoginForm,
    
  },
  data() {
    return {
      showAuthModal: false,
      isLoginActive: true,
      isLoggedIn: false,
      loggedInUserData: null,
    };
  },
  setup() {
    const router = useRouter(); 
    return { router }; 
  },
  created() {
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('loggedInUser');
    if (token && user) {
      try {
        this.loggedInUserData = JSON.parse(user);
        this.isLoggedIn = true;
      } catch (e) {
        console.error("Failed to parse user data from localStorage", e);
        localStorage.removeItem('authToken');
        localStorage.removeItem('loggedInUser');
      }
    }
  },
  methods: {
    toggleAuthModal() {
      this.showAuthModal = !this.showAuthModal;
      if (this.showAuthModal) {
        this.isLoginActive = true;
      }
    },
    
    handleOpenAuth(action) {
    this.showAuthModal = true;
    this.isLoginActive = action === 'login';
  },
    
    handleLoginSuccess(loggedInUser) {
      console.log('Login successful!', loggedInUser);
      this.showAuthModal = false;
      this.isLoggedIn = true;
      this.loggedInUserData = loggedInUser;
      this.router.push({ name: 'dashboard' });
    },
    handleAuthSuccess() {
      this.showAuthModal = false;
      this.isLoginActive = true;
      alert('Registration successful! Please log in!');
    },
    logout() {
      localStorage.removeItem('authToken');
      localStorage.removeItem('loggedInUser');
      this.isLoggedIn = false;
      this.loggedInUserData = null;
      console.log('User logged out.');
      this.router.push({ name: 'home' });
    }
  },
};
</script>

<style>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}

.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}

.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}

.auth-modal {
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background-color: white;
  padding: 20px;
  border: 1px solid #ccc;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.close-button {
  position: absolute;
  top: 10px;
  right: 10px;
  cursor: pointer;
}

.auth-switch button {
  padding: 8px 15px;
  margin-right: 5px;
  cursor: pointer;
  border: 1px solid #ccc;
  border-radius: 3px;
}

.auth-switch button.active {
  background-color: #007bff;
  color: white;
  border-color: #007bff;
}

</style>
