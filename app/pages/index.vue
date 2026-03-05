<script setup lang="ts">
import { useProducts } from "~/features/products/composables/useProduct";
import Autocomplete from "~/components/Atom/Autocomplete.vue";
import type { Product } from "~/store/products/types";

const { searchProducts, getProducts } = useProducts();
const productSearch = ref<string>("");
const productSearchSelect = ref<string>("");
const selectedProduct = ref<Product | null>(null);
const {
  data: productSearchData,
  error: productSearchError,
  isLoading: isLoadingProductSearch,
} = searchProducts(productSearch);

const {
  products: productsData,
  error: productsError,
  isLoading: isLoadingProducts,
} = getProducts();

watch(
  () => productSearchSelect.value,
  (newVal) => {
    if (newVal) {
      selectedProduct.value =
        productSearchData.value?.find((item) => item.title === newVal) ?? null;
    } else {
      selectedProduct.value = null;
    }
  },
);
</script>

<template>
  <VAppBar>
    <VAppBarTitle>
      <Autocomplete
        :loading="isLoadingProductSearch"
        :debounce="500"
        :items="productSearchData?.map((item) => item.title) ?? []"
        v-model:search="productSearch"
        v-model:select="productSearchSelect"
      />
    </VAppBarTitle>
  </VAppBar>
  <VMain>
    <ProductsGrid
      v-if="!isLoadingProducts"
      :products="selectedProduct ? [selectedProduct] : (productsData ?? [])"
    />
    <div v-else-if="isLoadingProducts">
      <p>Loading...</p>
    </div>
    <div v-else>
      <p>{{ "No products found" }}</p>
    </div>
    <ProductsCreateDialog />
  </VMain>
</template>

<style scoped>
.add-product-button {
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  z-index: 1000;
  background-color: blue;
}
</style>
