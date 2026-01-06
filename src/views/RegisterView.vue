<template>
    <div class="register-view">
      <SignupForm @signup-success="handleSignupSuccess" />
    </div>
  </template>
  
  <script>
  import SignupForm from '../components/SignupForm.vue';
  import { useRouter } from 'vue-router'; 
  
  export default {
    components: {
      SignupForm,
    },
    setup() {
      const router = useRouter();
  
      const handleSignupSuccess = () => {
       
        router.push({ name: 'login' });
        alert('Registration successful! Please log in.');
      };
  
      return { handleSignupSuccess };
    }
  };
  </script>
  
  <style scoped>
  .register-view {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 80vh; 
    background-color: #f0f2f5;
  }
  </style>