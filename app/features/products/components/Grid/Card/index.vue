<script setup lang="ts">
import IconButton from "~/components/Atom/IconButton.vue";
import { mdiHeart, mdiHeartOutline } from "@mdi/js";
import AppImage from "~/components/Atom/AppImage.vue";
import Card from "~/components/Molecule/Card/index.vue";

const props = defineProps<{
  title: string;
  description: string;
  image?: string;
  price: number;
  id: number;
}>();

const isFavorite = ref<boolean>(false);
  
  onMounted(() => {
      isFavorite.value = localStorage.getItem(`favorite-${props.title}`) === 'true';
  });

const onFavoriteClick = (id: number | string) => {
    isFavorite.value = !isFavorite.value;
    if (isFavorite.value) {
        localStorage.setItem(`favorite-${id}`, 'true');
    } else {
        localStorage.removeItem(`favorite-${id}`);
    }
};

const emit = defineEmits<{
  (e: 'image-error', value: number): void;
}>();

</script>

<template>
  <Card :id="id" :clickable="true" @click="navigateTo(`/products/${id}`)">
    <template #image>
      <AppImage class="AppImage" v-if="image" :src="image" alt="image" :id="id" @image-error="emit('image-error', id)" />

    </template>
    <template #title>
      {{ title }}
    </template>
    <template #description>
      {{ description }}
    </template>
    <template #actions>
      <IconButton :icon="isFavorite ? mdiHeart : mdiHeartOutline"  :id="title" @click="onFavoriteClick(title)" />
    </template>
  </Card>
</template>

<style scoped>
.AppImage {
    height: 30vh;
    object-fit: cover;
    aspect-ratio: 1/1;
}
</style>