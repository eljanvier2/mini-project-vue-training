<script setup lang="ts">
import { VForm } from "vuetify/components";

const props = defineProps<{}>();

const form = defineModel<any>({
  type: Boolean,
  required: true,
});
</script>

<template>
  <VForm v-model="form">
    <slot name="body" />
    <slot name="actions" />
  </VForm>
</template>
