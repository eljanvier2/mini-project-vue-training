<script setup lang="ts">
import { VDialog } from "vuetify/components";
import IconButton from "~/components/Atom/IconButton.vue";
import { mdiClose } from "@mdi/js";
import Card from "~/components/Molecule/Card/index.vue";

const props = defineProps<{
  title?: string;
  showCloseButton?: boolean;
}>();

const showDialog = defineModel<boolean>({
  type: Boolean,
  required: true,
});
</script>

<template>
  <VDialog v-model="showDialog" max-width="500px">
    <Card :id="0" :clickable="false">
      <slot name="closeButton" v-if="showCloseButton">
        <IconButton
          :icon="mdiClose"
          @click="showDialog = false"
          size="small"
          radius="10px"
          class="pa-3"
        />
      </slot>
      <slot name="body" />
    </Card>
      <template v-slot:activator>
        <slot name="activator" />
      </template>
    <slot name="actions" />
  </VDialog>
</template>
