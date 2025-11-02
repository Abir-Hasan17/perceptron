import { apiSlice } from "./apiSlice";

export interface Product {
  _id: string;
  title: string;
  description: string;
  category: string;
  price: number;
  discountedPrice?: number;
  discountEndDate?: string;
  images: string[];
  previewVideo?: string;
  seller: {
    _id: string;
    name: string;
    email: string;
    phone?: string;
  };
  stock: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductsResponse {
  products: Product[];
  pagination: {
    total: number;
    page: number;
    pages: number;
  };
}

export interface CreateProductRequest {
  title: string;
  description: string;
  category: string;
  price: number;
  discountedPrice?: number;
  discountEndDate?: string;
  stock: number;
  images?: string[];
  previewVideo?: string;
}

export const productApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<
      ProductsResponse,
      {
        category?: string;
        search?: string;
        minPrice?: number;
        maxPrice?: number;
        page?: number;
        limit?: number;
      }
    >({
      query: (params) => ({
        url: "/products",
        params,
      }),
      providesTags: ["Product"],
    }),
    getProductById: builder.query<{ product: Product }, string>({
      query: (id) => `/products/${id}`,
      providesTags: ["Product"],
    }),
    createProduct: builder.mutation<
      { message: string; product: Product },
      CreateProductRequest
    >({
      query: (productData) => ({
        url: "/products",
        method: "POST",
        body: productData,
      }),
      invalidatesTags: ["Product"],
    }),
    updateProduct: builder.mutation<
      { message: string; product: Product },
      { id: string; productData: CreateProductRequest }
    >({
      query: ({ id, productData }) => ({
        url: `/products/${id}`,
        method: "PUT",
        body: productData,
      }),
      invalidatesTags: ["Product"],
    }),
    deleteProduct: builder.mutation<{ message: string }, string>({
      query: (id) => ({
        url: `/products/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Product"],
    }),
    getSellerProducts: builder.query<{ products: Product[] }, void>({
      query: () => "/products/seller/my-products",
      providesTags: ["Product"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useGetSellerProductsQuery,
} = productApi;
