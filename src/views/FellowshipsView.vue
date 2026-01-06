<template>
<section class="dashboard-sections">
    <h2>Your Fellowships</h2>
    <p>Parties go here</p>
    <button>Create New Fellowship</button>
</section>
</template>

<script>
export default {
  name: 'FellowshipsView', 
  
};
</script>

<style scoped>
.fellowships-section {
    padding: 20px;
    max-width: 900px;
    margin: 20px auto;
    background-color: #f9f9f9;
    border-radius: 8px;
    border: 1px solid #ddd;
    box-shadow: inset 0 1px 3px rgba(0,0,0,0.05);
    text-align: center; /* Adjust as needed */
}

.fellowships-section h2 {
    margin-bottom: 15px;
    color: #333;
}

.fellowships-section p {
    margin-bottom: 20px;
    color: #555;
}

.fellowships-section button {
    padding: 10px 20px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-size: 1em;
    transition: background-color 0.3s ease;
}

.fellowships-section button:hover {
    background-color: #0056b3;
}
</style>