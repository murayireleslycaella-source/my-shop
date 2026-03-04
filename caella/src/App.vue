<template>
  <!-- Container for all products -->
  <div class="products-grid">
    <!-- Loop through products array -->
    <div class="product-card" v-for="item in products" :key="item.id">
      <!-- Product image -->
      <img :src="item.image" alt="Product image" height="200" />
      <!-- Product title -->
      <h2>{{ item.title }}</h2>
      <!-- Product description -->
      <p>{{ item.description }}</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from "vue"; // import Vue functions
import api from "./axios_config"; // import our axios instance

const products = ref([]); // reactive array to store products

// Fetch products when component loads
onMounted(async () => {
  try {
    const res = await api.get("/products"); // get data from API
    products.value = res.data; // save data to products array
  } catch (error) {
    console.error("Error fetching products:", error); // show error if API fails
  }
});
</script>

<style>
/* Simple 3-column grid layout */
.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 columns */
  gap: 20px; /* space between columns */
  padding: 20px;
}

.product-card {
  border: 1px solid #ddd;
  padding: 10px;
  border-radius: 5px;
  text-align: center;
}
</style>