import { getCategories, getProducts, ProductParams } from "@/lib/queries/product-queries";
import { useQuery } from "@tanstack/react-query";

export function useProducts(params: ProductParams = {}) {
  return useQuery({
    queryKey: ["products", params],
    queryFn: () => getProducts(params),
  });
}

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });
}