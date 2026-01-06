<template>
    <div class="random-monster-container">
      <h3>Summon a Random Monster!</h3>
      <button @click="fetchRandomMonster">Get Random Monster</button>
      <div v-if="loading" class="loading-message">Summoning monster...</div>
      <div v-if="errorMessage" class="error-message">{{ errorMessage }}</div>
  
      <div v-if="monster" class="monster-details-display">
        <h4>{{ monster.name }}</h4>
        <p><strong>Size:</strong> {{ monster.size }}</p>
        <p><strong>Type:</strong> {{ monster.type }} ({{ monster.alignment }})</p>
        <p><strong>Armor Class:</strong> {{ getArmorClassString(monster.armor_class) }}</p>
        <p><strong>Hit Points:</strong> {{ monster.hit_points }} ({{ monster.hit_dice }})</p>
        <p><strong>Challenge Rating:</strong> {{ monster.challenge_rating }}</p>
        <p v-if="monster.desc"><strong>Description:</strong> {{ monster.desc }}</p>
        <p v-if="monster.url"><strong>API URL:</strong> <a :href="monster.url" target="_blank">{{ monster.url }}</a></p>
        </div>
    </div>
  </template>
  
  <script>
  export default {
    name: 'RandomMonsterGenerator',
    data() {
      return {
        monster: null,
        loading: false,
        errorMessage: ''
      };
    },
    methods: {
      async fetchRandomMonster() {
        this.loading = true;
        this.errorMessage = '';
        this.monster = null;
  
        try {
        
          const response = await fetch('http://localhost:9000/api/monsters/random');
  
          if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`HTTP error! Status: ${response.status} - ${errorText.substring(0, 100)}...`);
          }
  
          const data = await response.json();
          this.monster = data; 
        } catch (error) {
          console.error('Error fetching monster:', error);
          this.errorMessage = `Failed to summon monster: ${error.message}.`;
        } finally {
          this.loading = false;
        }
      },
    
      getArmorClassString(armorClasses) {
          if (!armorClasses || armorClasses.length === 0) {
              return 'N/A';
          }
          
          return armorClasses.map(ac => {
              let type = ac.type ? `${ac.type}: ` : '';
              let value = ac.value !== undefined ? `${ac.value}` : '';
              let armorNames = ac.armor && Array.isArray(ac.armor) ? 
                              ac.armor.map(a => a.name).filter(Boolean).join(', ') : '';
              let armorPart = armorNames ? ` (${armorNames})` : '';
  
              return `<span class="math-inline">\{type\}</span>{value}${armorPart}`;
          }).join('; ');
      }
    },
    created() {

      this.fetchRandomMonster();
    }
  };
  </script>
  
  <style scoped>
  .random-monster-container {
    margin-top: 30px;
    padding: 20px;
    background-color: #f9f9f9;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    text-align: center;
  }
  .random-monster-container h3 {
    color: #333;
    margin-bottom: 15px;
  }
  .random-monster-container button {
    padding: 10px 20px;
    font-size: 1em;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    transition: background-color 0.2s ease;
    margin-bottom: 20px;
  }
  .random-monster-container button:hover {
    background-color: #0056b3;
  }
  .loading-message {
    color: #555;
    font-style: italic;
    margin-top: 10px;
  }
  .error-message {
    color: #d9534f;
    font-weight: bold;
    margin-top: 10px;
  }
  .monster-details-display {
    text-align: left;
    margin-top: 20px;
    border-top: 1px solid #eee;
    padding-top: 20px;
  }
  .monster-details-display h4 {
    color: #28a745;
    margin-bottom: 10px;
  }
  .monster-details-display p {
    margin-bottom: 5px;
    color: #444;
  }
  .monster-details-display strong {
    color: #000;
  }
  </style>