<template>
<section class="dashboard-sections monster-generator-section">
    <RandomMonsterGenerator /> 
</section>
</template>

<script>
import RandomMonsterGenerator from '../components/RandomMonsterGenerator.vue';

export default {
  name: 'MonstersView', 
  components: {
    RandomMonsterGenerator,
  },
};
</script>

<style scoped>
.monster-generator-section {
    padding: 20px;
    max-width: 900px;
    margin: 20px auto;
    background-color: #e6f7ff; 
    border-radius: 8px;
    border: 1px solid #91d5ff; 
    box-shadow: inset 0 1px 3px rgba(0,0,0,0.05);
    text-align: center;
}
</style>