import * as yup from "yup";

export interface Product {
  id: number;
  title: string;
  slug: string;
  price: number;
  description: string;
  category: Category;
  images: string[];
}

export interface Category {
  id: number;
  name: string;
  image: string;
  slug: string;
}

export interface CreateProduct {
  title: string;
  price: number;
  description: string;
  categoryId: number;
  image: string;
}

export interface CreateProductRequest {
  title: string;
  price: number;
  description: string;
  categoryId: number;
  images: string[];
}

export const ProductCreateSchema: yup.ObjectSchema<CreateProduct> = yup.object({
  title: yup.string().required("Title is required"),
  price: yup
    .number()
    .moreThan(0, "Price must be greater than 0")
    .required("Price is required"),
  description: yup.string().required("Description is required"),
  categoryId: yup.number().required("Category is required"),
  image: yup.string().url("Invalid image URL").required("Image URL is required"),
});
