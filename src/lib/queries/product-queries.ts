
import { api } from "@/lib/api";
import { Product, ProductsResponse } from "@/types/product";

 export interface ProductParams {
  search?: string;
  category?: string;
  sortBy?: string;
  order?: string;
  limit?: number;
  skip?: number;
}

export const getProducts = (params: ProductParams = {}) => {
  const { search, category, sortBy, order, limit = 12, skip = 0 } = params;
  const query = new URLSearchParams({
    limit: String(limit),
    skip: String(skip),
  });
  if (sortBy) query.set("sortBy", sortBy);
  if (order) query.set("order", order);
  let endpoint = "/products";
   if (search) {
    endpoint = `/products/search?q=${encodeURIComponent(search)}&${query}`;
  } else if (category) {
    endpoint = `/products/category/${encodeURIComponent(category)}?${query}`;
  } else {
    endpoint += `?${query}`;
  }
  return api.get<ProductsResponse>(endpoint);
};

export const getCategories = () => {
  return api.get<string[]>("/products/category-list");
};

export const getProduct = (id: string) => {
  return api.get<Product>(`/products/${id}`);
};
