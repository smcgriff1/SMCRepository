<template>
    <form @submit.prevent="registerUser">
        <h2>Create an Account</h2>
        <div>
            <label for="username">Username:</label> 
            <input type="text" id="username" v-model="username" required>
        </div>
        <div>
            <label for="email">Email:</label>
            <input type="email" id="email" v-model="email" required>
        </div>
        <div>
            <label for="password">Password:</label>
            <input type="password" id="password" v-model="password" required>
        </div>
        <div>
            <label for="confirmPassword">Confirm Password:</label>
            <input type="password" id="confirmPassword" v-model="confirmPassword" required>
        </div>
        <button type="submit">Sign Up</button>
        <div v-if="error" class="error-message">{{ error }}</div>
        <div v-if="successMessage" class="success-message">{{ successMessage }}</div>
    </form>
</template>

<script>

export default {
    data() {
        return {
            username: '',
            email: '',
            password: '',
            confirmPassword: '',
            role: 'ROLE_USER',
            error: '',
            successMessage: '',
            apiUrl: import.meta.env.VITE_REMOTE_API,
        };
    },
    methods: {
        registerUser() {
            console.log('registerUser method called!');
            this.error = '';
            this.successMessage = '';

            fetch(`${this.apiUrl}/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ username: this.username, email: this.email, password: this.password, confirmPassword: this.confirmPassword, role: this.role }),
            })
            .then(response => {
                if (!response.ok) {
                    return response.json().then(errData => {
                        throw new Error(errData.message || 'Signup failed. Please try again.' );
                    });
                }
                return response.json();
            })
            .then(data => {
                this.successMessage = 'Account created successfully!';
                console.log('Signup successful:', data);
                this.username = '';
                this.email = '';
                this.password = '';
                this.confirmPassword = '';
                this.$emit('signup-success');
            })
            .catch(err => {
                this.error = err.message || 'Network error. Please check your connection.';
                console.error('Signup error:', err);
            });
        },
    },
};
</script>

<style>
form {
    display: flex;
    flex-direction: column;
    width: 300px;
    margin: 20px auto;
    padding: 20px;
    border: 1px solid #ccc;
    border-radius: 5px;
}

h2 {
    text-align: center;
    margin-bottom: 20px;
}

div {
    margin-bottom: 10px;
}

label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
}

input[type='text'],
input[type='email'],
input[type='password'] {
    width: 100%;
    padding: 8px;
    border: 1px solid #ddd;
    border-radius: 3px;
    box-sizing: border-box;
}

button[type='submit'] {
    padding: 10px 15px;
    background-color: #007bff;
    color: white;
    border: none;
    border: none;
    border-radius: 3px;
    cursor: pointer;
    font-size: 16px;
}

.error-message {
    color: red;
    margin-top: 10px;
}

.success-message {
    color: green;
    margin-top: 10px;
}
    </style>