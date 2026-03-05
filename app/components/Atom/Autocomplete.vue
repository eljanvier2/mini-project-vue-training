<script setup lang="ts">
import { VAutocomplete } from "vuetify/components";

const props = defineProps<{
  items: string[];
  debounce?: number;
  search: string;
  select: string;
}>();

const emit = defineEmits<{
  (e: "update:search", value: string): void;
  (e: "update:select", value: string): void;
}>();

const search = computed({
  get() {
    return props.search;
  },
  set(value: string) {
    emit("update:search", value);
  },
});

const select = computed({
  get() {
    console.log(props.select);
    return props.select;
  },
  set(value: string) {
    emit("update:select", value);
  },
});

</script>

<template>
  <VAutocomplete
    :items="items"
    v-model:search="search"
    v-model="select"
    :debounce="debounce"
  />
</template>

<style scoped>
.v-autocomplete {
  width: 100%;
}
</style>
