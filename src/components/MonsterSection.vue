<template>
    <section class="monsters">
        <h2>Featured Monsters</h2>
        <div class="featured-monsters-container">
        </div>
        <h2>Join Today!</h2>
        <p>The adventure never ends! Continuous battles, treasure, and glory to be had! Join today!</p>
        <div class="auth-buttons">
            <button @click="emitLogin">Login</button>
            <button @click="emitSignup">Signup</button>
        </div>
    </section>
</template>

<script>

import { ref } from 'vue';

export default {
    emits: ['open-auth'],
    setup(props, { emit }) {
        const monster = ref(null);
        const apiUrl = import.meta.env.VITE_REMOTE_API;

        const fetchRandomMonster = () => {
            fetch(`${apiUrl}/monsters/random-details`)
            .then(response => {
                if (!response.ok) {
                    throw new Error(`HTTP Error! Status: ${response.status}`);
                }
                return response.json();
            })
            .then(data => {
                monster.value = JSON.stringify(data);
            })
            .catch(error => {
                console.error("Could not fetch monster:", error);
                monster.value = "Failed to load monster,";
            });
        };

        const emitLogin = () => {
            emit('open-auth', 'login');
        };

        const emitSignup = () => {
            emit('open-auth', 'signup');
        };
        return {
            monster,
            fetchRandomMonster,
            emitLogin,
            emitSignup,
        };
    },
};
</script>