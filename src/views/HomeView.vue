<template>
    <div class="home-view">
      <HeroSection />
      <HeroesSection />
      <MonsterSection @open-auth="handleOpenAuth"/> </div>
  </template>
  
  <script>
  import HeroSection from '../components/HeroSection.vue';
  import HeroesSection from '../components/HeroesSection.vue';
  import MonsterSection from '../components/MonsterSection.vue';
  
  export default {
    components: {
      HeroSection,
      HeroesSection,
      MonsterSection,
    },
    
    methods: {
      handleOpenAuth(action) {
        this.$emit('open-auth-modal', action); 
      }
    }
  };
  </script>
  
  <style scoped>
  </style>