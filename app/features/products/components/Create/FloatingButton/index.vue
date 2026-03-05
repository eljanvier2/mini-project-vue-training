<script setup lang="ts">
import IconButton from "~/components/Atom/IconButton.vue";
import { mdiPlus } from "@mdi/js";

const emit = defineEmits<{
  (e: 'add-product'): void;
}>();
</script>

<template>
  <IconButton
    :icon="mdiPlus"
    class="add-product-button"
    size="x-large"
    iconSize="3rem"
    radius="40px"
    @click="emit('add-product')"
  />
</template>

<style scoped>
.add-product-button {
  position: fixed;
  bottom: 2rem;
  padding: 3rem;
  right: 2rem;
  z-index: 1000;
  background-color: blue;
}
</style>
