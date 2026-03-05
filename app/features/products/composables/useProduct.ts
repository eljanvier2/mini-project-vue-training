import { useApi } from "~/store/api";
import type {
  CreateProduct,
  CreateProductRequest,
  Product,
} from "~/store/products/types";
import { useQuery, useMutation, useQueryClient } from "@tanstack/vue-query";
import { useProductsApi } from "~/services/products/api";
import type { omit } from "vuetify/lib/util/helpers.mjs";

export function useProducts() {
  const queryClient = useQueryClient();
  const {
    getProductsApi,
    searchProductsApi,
    createProductApi,
    getProductByIdApi,
  } = useProductsApi();

  function getProducts() {
    const {
      data: products,
      isLoading,
      error,
    } = useQuery({
      queryKey: ["products"],
      queryFn: async () => {
        const response: Product[] = await getProductsApi();
        return response.filter((product) => product.images.length > 0);
      },
    });
    return { products, isLoading, error };
  }

  function getProductById(productId: number) {
    const {
      data: product,
      isLoading,
      error,
    } = useQuery({
      queryKey: ["product", productId],
      queryFn: async () => getProductByIdApi(productId),
    });
    return { product, isLoading, error };
  }

  function searchProducts(searchQuery: Ref<string>) {
    return useQuery({
      queryKey: ["productSearch", searchQuery.value],
      queryFn: async () => searchProductsApi(searchQuery.value),
      enabled: computed(() => !!searchQuery.value),
    });
  }

  const createProduct = useMutation({
    mutationFn: (sentProduct: CreateProduct) => {
      const sentProductRequest: CreateProductRequest = {
        title: sentProduct.title,
        price: sentProduct.price,
        description: sentProduct.description,
        categoryId: sentProduct.categoryId,
        images: [sentProduct.image],
      };
      return createProductApi(sentProductRequest);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["products"] });
      await queryClient.invalidateQueries({ queryKey: ["productSearch"] });
    },
  });

  return {
    searchProducts,
    getProducts,
    getProductById,
    createProduct,
  };
}
