<script setup lang="ts">
import { VBtn } from "vuetify/components";
// @ts-ignore
import SvgIcon from '@jamescoyle/vue-icon';

const props = defineProps<{
  icon: string;
  radius?: string;
  size?: string;
  iconSize?: string;
}>();
</script>

<template>
  <v-btn :size="size" :height="radius" :width="radius">
    <svg-icon type="mdi" :path="icon" :size="iconSize" />
  </v-btn>
</template>

<style scoped>
.v-btn {
  border-radius: 50%;
}</style>
