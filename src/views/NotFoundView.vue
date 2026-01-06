<template>
    <div class="not-found-container">
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <router-link to="/">Go to Home</router-link>
    </div>
  </template>
  
  <script>
  export default {
    name: 'NotFoundView'
  };
  </script>
  
  <style scoped>
  .not-found-container {
    text-align: center;
    padding: 50px;
    color: #555;
  }
  h1 {
    font-size: 3em;
    color: #dc3545;
  }
  p {
    font-size: 1.2em;
    margin-bottom: 20px;
  }
  </style>