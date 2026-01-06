<template>
    <form @submit.prevent="login">
        <h2>Login</h2>
        <div>
            <label for="usernameOrEmail">Username or Email:</label>
            <input type="text" id="usernameOrEmail" v-model="usernameOrEmail" required>
        </div>
        <div>
            <label for="password">Password:</label>
            <input type="password" id="password" v-model="password" required>
        </div>
        <button type="submit">Log In</button>
        <div v-if="error" class="error-message">{{ error }}</div>
    </form>
</template>

<script>

export default {
    data() {
        return {
            usernameOrEmail: '',
            password: '',
            error: '',
            apiUrl: import.meta.env.VITE_REMOTE_API,
        };
    },
    methods: {
        login() {
            this.error = '';

            console.log('Logging in with:', this.usernameOrEmail, this.password);

            fetch(`${this.apiUrl}/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username: this.usernameOrEmail, password: this.password }),
            })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(errData => {
                        throw new Error(errData.message || 'Login failed. Please try again.');
                    });
                }
                return response.json();
            })
            .then(data => {
                console.log('Login successful:', data);
                const token = data.token;
                const loggedInUser = data.user;
                
                localStorage.setItem('authToken', token);
                localStorage.setItem('loggedInUser', JSON.stringify(loggedInUser));
                this.$emit('login-success', loggedInUser);
                
            })
            .catch(err => {
                this.error = err.message || 'Network error. Please check your connection.';
                console.error('Login error:', err);
            });
            this.usernameOrEmail = '';
            this.password = '';
        },
    },
};
</script>