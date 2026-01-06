<template>
    <div class="dashboard-container">
        <h1>Welcome, {{ user ? user.username : 'Adventurer' }}</h1>
        <p>Lets being your journey!</p>

        <section class="dashboard-sections character-list-section">
            <h2>Your Champions</h2>
            <button @click="showCreateCharacterModal = true">Create New Character</button>
            <div v-if="showCreateCharacterModal" class="modal-overlay">
                <div class="modal-content">
                    <h3>Create your Champion</h3>
                    <form @submit.prevent="createCharacter">
                        <div class="form-group">
                            <label for="newCharacterName">Name:</label>
                            <input type="text" id="newCharacterName" v-model="newCharacter.name" required />
                            </div>
                            <div class="form-group">
                                <label for="newCharacterDescription">Description:</label>
                                <textarea id="newCharacterDescription" v-model="newCharacter.description" required></textarea>
                                </div>
                                <div class="modal-actions">
                                    <button type="submit" class="submit-button">Summon Champion</button>
                                    <button type="button" @click="closeCreateCharacterModal" class="cancel-button">Cancel</button>
                                </div>
                            </form>
                         </div>
                        </div>
                        <div v-if="characters.length> 0" class="character-list">
                            <div v-for="character in characters" :key="character.characterId" class="character-card">
                             <h3>{{ character.name }}</h3>
                            <p class="description">{{ character.description }}</p>
                            <div class="character-actions">
                             <button @click="editCharacter(character)">Edit</button>
                            <button @click="deleteCharacter(character.characterId)" class="delete-button">Delete</button>
                        </div>
                    </div>
                 </div>
                <p v-else class="no-characters-message">There are no champions at the ready. Summon one!</p>
                <div v-if="showEditCharacterModal" class="modal-overlay">
                <div class="modal-content">
                    <h3>Edit Champion</h3>
                    <form @submit.prevent="updateCharacter">
                        <div class="form-group">
                            <label for="editCharacterName">Name:</label>
                            <input type="text" id="editCharacterName" v-model="editingCharacter.name" required />
                        </div>
                        <div class="form-group">
                            <label for="editCharacterDescription">Description:</label>
                            <textarea id="editCharacterDescription" v-model="editingCharacter.description" required></textarea>
                        </div>
                        <div class="modal-actions">
                            <button type="submit" class="submit-button">Save Changes</button>
                            <button type="button" @click="closeEditCharacterModal" class="cancel-button">Cancel</button>
                        </div>
                    </form>
                </div>
            </div>
               
            </section>

    
          

            <button @click="handleLogout" class="logout-button">Logout</button>
    </div>
</template>

<script>
import axios from 'axios';


export default {
    props: {
        user: {
            type: Object,
            required: true
        }
    
    },

    data() {
        return {
        characters: [],
        showCreateCharacterModal: false,
        showEditCharacterModal: false,
        newCharacter: {
            name: '',
            description: ''
        },
        editingCharacter: null
    };
},
mounted() {
    this.fetchCharacters();
},

methods: {
        handleLogout() {
            this.$emit('logout');
        },

fetchCharacters() {
    const token = localStorage.getItem('authToken');
    if (!token) {
        console.error("No authentication token found. User not logged in.");
        return;
    }

    axios.get(`${import.meta.env.VITE_REMOTE_API}/characters`, {
        headers: { Authorization: `Bearer ${token}` } 
    })
    .then(response => {
        this.characters = response.data;
        console.log("Characters fetched:", this.characters);
    })
    .catch(error => {
        console.error("Error fetching characters:", error);
        if (error.response && error.response.status === 401) {
            this.handleLogout();
            alert("Your session has expired. Please log in again.");
        } else {
            alert("Failed to load characters. Please try again.");
        }
    });
},
createCharacter() {
    const token = localStorage.getItem('authToken');
    if (!token) {
        console.error("No authentication token found.");
        return;
    }
    axios.post(`${import.meta.env.VITE_REMOTE_API}/characters`, this.newCharacter, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        alert("Character created successfully! Character ID: " + response.data);
        this.closeCreateCharacterModal();
        this.fetchCharacters();
        this.resetNewCharacterForm();
    })
    .catch(error => {
        console.error("Error creating character:", error);
        if (error.response && error.response.status === 400) {
            alert("Failed to create character: " + (error.response.data.message || "Invalid input."));
        } else if (error.response && error.response.status === 401) {
            this.handleLogout();
            alert("Your session has expired. Please log in again.");
        } else {
            alert("Failed to create character. Please try again.");
        }
    });
},

closeCreateCharacterModal() {
    this.showCreateCharacterModal = false;
    this.resetNewCharacterForm();
},
resetNewCharacterForm() {
    this.newCharacter.name = '';
    this.newCharacter.description = '';
},
editCharacter(character) {
    this.editingCharacter = { ...character };
    this.showEditCharacterModal = true;
},
    
deleteCharacter(characterId) {
    if (!confirm("Are you sure you want to banish this Hero?")) {
        return;
    }

    const token = localStorage.getItem('authToken');
    if (!token) {
        console.error("No authentication token found.");
        return;
    }

    axios.delete(`${import.meta.env.VITE_REMOTE_API}/characters/${characterId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    })
    .then(() => {
        alert("Champion banished successfully!");
        console.error("Error deleting character:", error);
        if (error.response && error.response.status === 401) {
            this.handleLogout();
            alert("Your session has expired. Please log in again.");
        } else if (error.response && error.response.status === 403) {
            alert("You are not authorized to delete this character.");
        } else if (error.response && error.response.status === 404) {
            alert("Character not found.");
        } else {
            alert("Failed to delete character. Please try again.");
        }
    });

    },

    updateCharacter() {
    const token = localStorage.getItem('authToken');
    if (!token) {
        console.error("No authentication token found.");
        return;
    }

    if (!this.editingCharacter || !this.editingCharacter.characterId) {
        console.error("No character selected for editing or missing ID.");
        alert("Error: No character selected for editing.");
        return;
    }

    axios.put(`${import.meta.env.VITE_REMOTE_API}/characters/${this.editingCharacter.characterId}`, this.editingCharacter, {
        headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
        }
    })
    .then(response => {
        alert("Champion updated successfully!");
        this.closeEditCharacterModal(); 
        this.fetchCharacters(); 
    })
    .catch(error => {
        console.error("Error updating character:", error);
        if (error.response && error.response.status === 400) {
            alert("Failed to update character: " + (error.response.data.message || "Invalid input."));
        } else if (error.response && error.response.status === 401) {
            this.$emit('logout'); // Emit logout if session expired
            alert("Your session has expired. Please log in again.");
        } else if (error.response && error.response.status === 403) {
            alert("You are not authorized to update this character.");
        } else if (error.response && error.response.status === 404) {
            alert("Character not found.");
        } else {
            alert("Failed to update character. Please try again.");
        }
    });
},

closeEditCharacterModal() {
    this.showEditCharacterModal = false;
    this.editingCharacter = null; 
},
    }
}
 


</script>

<style scoped>
.dashboard-container {
    padding: 20px;
    max-width: 900px;
    margin: 20px auto;
    background-color: #f9f9f9;
    border-radius: 8px;
    border: 1px solid #ddd;
    box-shadow: inset 0 1px 3px rgba(0,0,0,0.05);
}

.dashboard-sections button {
    margin-top: 15px;
    padding: 10px 20px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1em;
    transition: background-color 0.3s ease;
}

.dashboard-sections button:hover {
    background-color: #0056b3;
}

.logout-button {
    margin-top: 40px;
    padding: 12px 25px;
    background-color: #dc3545;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1.1em;
    transition: background-color 0.3s ease;
}

.logout-button:hover {
    background-color: #c82333;
}

.character-list-section {
    text-align: left;
}

.character-list {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 20px;
    margin-top: 20px;
}

.character-card {
    background-color: #f0f0f0;
    border: 1px solid #ccc;
    border-radius: 8px;
    padding: 15px;
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}

.character-card h3 {
    color: #333;
    margin-top: 0;
    margin-bottom: 10px;
    border-bottom: none;
}

.character-card .description {
    font-style: italic;
    color: #666;
    font-size: 0.9em;
    margin-bottom: 15px;
}

.character-action button {
    margin-top: 5px;
    margin-right: 10px;
    padding: 8px 15px;
    font-size: 0.9em;
    background-color: #6c757d;
}

.character-action button:hover {
    background-color: #5a6268;
}

.character-action .delete-button {
    background-color: #dc3545;
}

.character-action .delete-button:hover {
    background-color: #c82333;
}

.no-characters-message {
    color: #777;
    margin-top: 20px;
    font-style: italic;
    text-align: center;
}

.modal-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    display: flex;
    justify-content: center;
    z-index: 1000;
}

.modal-content {
    background-color: #fff;
    padding: 30px;
    border-radius: 10px;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    width: 90%;
    max-width: 500px;
    text-align: left;
}

.modal-content h3 {
    text-align: center;
    color: #333;
    margin-bottom: 20px;
    font-size: 1.5em;
}

.form-group {
    margin-bottom: 15px;
}

.form-group label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
    color: #555;
}

.form-group input[type="text"],
.form-group textarea {
    width: calc(100% - 20px);
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 1em;
    box-sizing: border-box;
}

.form-group textarea {
    resize: vertical;
    min-height: 80px;
}

.modal-actions {
    text-align: right;
    margin-top: 20px;
}

.modal-actions button {
    margin-left: 10px;
    padding: 10px 20px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1em;
    transition: background-color 0.3s ease;
}

.modal-actions .cancel-button {
    background-color: #6c757d;
    color: white;
}

.modal-actions .cancel-button:hover {
    background-color: #5a6268;
}


</style>