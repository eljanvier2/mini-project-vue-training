<script setup lang="ts">
import MoleculeDialog from "~/components/Molecule/Dialog/index.vue";
import FloatingButton from "~/features/products/components/Create/FloatingButton/index.vue";
import Form from "~/components/Molecule/Form/index.vue";
import TextField from "~/components/Atom/TextField.vue";
import type { CreateProduct } from "~/store/products/types";
import { ProductCreateSchema } from "~/store/products/types";
import { useProducts } from "~/features/products/composables/useProduct";
import * as yup from "yup";

const { createProduct } = useProducts();
const showAddProductDialog = ref<boolean>(false);
const formActivated = ref<boolean>(true);
const form = ref<CreateProduct>({
  title: "",
  price: 0,
  description: "",
  categoryId: 1,
  image: "",
});

const errors = ref<Record<string, string>>({});

async function handleSubmit() {
  errors.value = {};

  try {
    const validatedData: CreateProduct = await ProductCreateSchema.validate(
      form.value,
      { abortEarly: false },
    );
    await createProduct.mutateAsync(validatedData);
    showAddProductDialog.value = false;
    form.value = {
      title: "",
      price: 0,
      description: "",
      categoryId: 1,
      image: "",
    };
    
  } catch (error) {
    if (error instanceof yup.ValidationError) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of error.inner) {
        if (issue.path && !fieldErrors[issue.path]) {
          fieldErrors[issue.path] = issue.message;
        }
      }
      errors.value = fieldErrors;
    } else if (error instanceof Error) {
      errors.value.apiError = error.message;
      console.log(errors.value.apiError, "api error");
    }
  }
}
</script>

<template>
  <MoleculeDialog
    v-model="showAddProductDialog"
    title="Add Product"
    :show-close-button="true"
  >
    <template v-slot:activator>
      <FloatingButton @add-product="showAddProductDialog = true" />
    </template>
    <template #body>
      <Form v-model="formActivated">
        <template #body>
          <TextField
            label="Title"
            v-model="form.title"
            type="text"
            placeholder="Enter title"
            :error="!!errors.title"
            :error-message="errors.title"
          />
          <TextField
            label="Price"
            v-model="form.price"
            type="number"
            placeholder="Enter price"
            :error="!!errors.price"
            :error-message="errors.price"
          />
          <TextField
            label="Description"
            v-model="form.description"
            type="text"
            placeholder="Enter description"
            :error="!!errors.description"
            :error-message="errors.description"
          />
          <TextField
            label="Category"
            v-model="form.categoryId"
            type="number"
            placeholder="Enter category"
            :error="!!errors.categoryId"
            :error-message="errors.categoryId"
          />
          <TextField
            label="Image URL"
            v-model="form.image"
            type="text"
            placeholder="Enter image"
            :error="!!errors.image"
            :error-message="errors.image"
          />
        </template>
      </Form>
    </template>
    <template #actions>
      <VBtn @click="handleSubmit">Add Product</VBtn>
    </template>
  </MoleculeDialog>
</template>
