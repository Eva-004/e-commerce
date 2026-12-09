import { api } from "@/lib/api";

type CheckoutRequest = {
  userId: number;
  products: {
    id: number;
    quantity: number;
  }[];
};

export type CheckoutResponse = {
  id: number;
  userId: number;
  total: number;
  totalProducts: number;
  totalQuantity: number;
};

export const submitCheckout = (data: CheckoutRequest) => {
  return api.post<CheckoutResponse>("/carts/add", data);
};