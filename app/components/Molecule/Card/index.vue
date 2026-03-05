<script setup lang="ts">
import { VCard } from "vuetify/components";

const props = defineProps<{
  id: number;
  clickable?: boolean;
}>();
</script>

<template>
  <v-card :link="clickable" :ripple="clickable" @click="clickable && $emit('click', id)">
    <slot name="image" />
    <v-card-title><slot name="title" /></v-card-title>
    <v-card-subtitle><slot name="description" /></v-card-subtitle>
    <v-card-text><slot /></v-card-text>
    <v-card-actions>
        <slot name="actions" />
    </v-card-actions>
  </v-card>
</template>

<style scoped>
.v-card {
  height: 50vh;
}
.v-img {
  height: 30vh;
  object-fit: cover;
}
</style>