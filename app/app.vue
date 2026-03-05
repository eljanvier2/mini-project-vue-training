<script setup lang="ts">
import { VApp } from "vuetify/components";

</script>

<template>
  <VApp :theme="'themeName'">
    <NuxtLayout>
      <div>
        <NuxtPage />
      </div>
    </NuxtLayout>
  </VApp>
</template>
