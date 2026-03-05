<script setup lang="ts">
import { VImg } from "vuetify/components";

const props = defineProps<{
    src: string;
    alt: string;
    id: number;
}>();

const emit = defineEmits<{
    (e: 'image-error', value: number): void;
}>();
</script>

<template>
    <v-img :src="src" :alt="alt" @error="emit('image-error', id)" />
</template>

<style scoped>
.v-img {
    width: 100%;
    height: 100%;
}
</style>