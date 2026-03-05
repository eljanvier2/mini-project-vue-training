<script setup lang="ts">
import { VTextField } from "vuetify/components";

const props = defineProps<{
  label: string;
  type:
    | "text"
    | "number"
    | "email"
    | "password"
    | "tel"
    | "url"
    | "search"
    | "date"
    | "time"
    | "datetime-local"
    | "month"
    | "week";
  placeholder: string;
  required?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  hint?: string;
  error?: boolean;
  errorMessage?: string;
}>();

const model = defineModel<string | number>({
  type: [String, Number],
  required: true,
});
</script>

<template>
  <VTextField
    v-model="model"
    :label="label"
    :type="type"
    :required="required"
    :disabled="disabled"
    :readonly="readonly"
    :placeholder="placeholder"
    :hint="hint"
    :error="error"
    :error-messages="errorMessage"
  />
</template>
