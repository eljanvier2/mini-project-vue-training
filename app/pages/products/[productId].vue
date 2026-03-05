<script setup lang="ts">
import { useProducts } from "~/features/products/composables/useProduct";

const { productId } = useRoute().params;
const productIdNumber = Number(productId);
const { getProductById } = useProducts();
const { product, isLoading, error } = getProductById(productIdNumber);
</script>

<template>
  <div v-if="isLoading">Loading...</div>
  <div v-else-if="error">Error: {{ error.message }}</div>
  <div v-else>
    <h1>{{ product?.title }}</h1>
    <p>{{ product?.description }}</p>
    <p>{{ product?.price }}</p>
    <p>{{ product?.category.name }}</p>
    <p>{{ product?.images[0] }}</p>
  </div>
</template>
