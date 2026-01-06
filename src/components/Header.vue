<template>
<header> 
    <div class="logo-container">
    <img src="/img/TTlogo.png" alt="TavernTales Logo">
    <div class="logo-text">TavernTales: Weekly Battles</div>
    </div>
    <nav>
        <router-link to="/" class="nav-item">Home</router-link>

        <template v-if="isLoggedIn">
        <router-link to="/dashboard" class="nav-item">Characters</router-link>
        <router-link to="/fellowships" class="nav-item">Fellowships</router-link>
        <router-link to="/monsters" class="nav-item">Monsters</router-link>
        <button @click="$emit('logout')" class="nav-button">Logout</button>
      </template>

      <template v-else>
    <button @click="toggleAuthModal">Login/Signup</button> </template>
      </nav>
      </header>
      </template>

    
 
    


<script>

export default {
    props: {
        isLoggedIn: {
            type: Boolean,
            required: true,
        },
    },
    emits: ['toggle-auth', 'logout'], 
    methods: {
        toggleAuthModal() {
            this.$emit('toggle-auth');
        },
    },
};
</script>


<style>
header {
    background-color: #333;
    color: #e0e0e0;
    padding: 10px 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.logo-container {
    display: flex;
    align-items: center;
}

.logo-container img {
    max-height: 100px;
    margin-right: 10px;
}

nav a, nav button {
    color: #e0e0e0;
    text-decoration: none;
    margin-left: 20px;
    font-size: 16px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    font-family: 'Jacques Francois', serif;
}

nav a:hover, nav button:hover {
    color: #aaa;
}

</style>