import { useApi } from "~/store/api";
import type { CreateProductRequest, Product } from "~/store/products/types";

export const useProductsApi = () => {
    const { getApi, postApi } = useApi();

    const getProductsApi = async (): Promise<Product[]> => {
        return await getApi("products");
    }

    const getProductByIdApi = async (id: number): Promise<Product> => {
        return await getApi(`products/${id}`);
    }

    const searchProductsApi = async (query: string): Promise<Product[]> => {
        return await getApi(`products?title=${query}`);
    }

    const createProductApi = async (product: CreateProductRequest ) => {
        return await postApi("products", product);
    }

    return { getProductsApi, searchProductsApi, createProductApi, getProductByIdApi };
}