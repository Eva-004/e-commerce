
import { api } from "@/lib/api";
import { ProductsResponse } from "@/types/product";

export const getProducts = () => {
  return api.get<ProductsResponse>("/products?limit=10");
};
