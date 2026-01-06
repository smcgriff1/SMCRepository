<template>
    <div class="login-view">
      <LoginForm @login-success="handleLoginSuccess" />
    </div>
  </template>
  
  <script>
  import LoginForm from '../components/LoginForm.vue';
  import { useRouter } from 'vue-router'; 

  export default {
    components: {
      LoginForm,
    },
    setup() {
      const router = useRouter(); 
      const handleLoginSuccess = (loggedInUser) => {
        
        console.log('Login successful!', loggedInUser);
       
        router.push({ name: 'dashboard' });
      };
  
      return { handleLoginSuccess };
    }
  };
  </script>
  
  <style scoped>
  .login-view {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh; 
    background-color: #f0f2f5;
  }
  </style>