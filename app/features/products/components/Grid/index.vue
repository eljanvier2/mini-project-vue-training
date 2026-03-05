<script setup lang="ts">
import type { Product } from "~/store/products/types";

const props = defineProps<{
  products: Product[];
}>();


</script>

<template>
  <div class="grid">
    <ProductsGridCard
      v-for="product in products"
      :key="product.id"
      :title="product.title"
      :description="product.description"
      :image="product.images[0]"
      :price="product.price"
      :id="product.id"
      :is-product-favorite="false"
    />
  </div>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
</style>
