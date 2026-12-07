
import { api } from "@/lib/api";
import { Cart } from "@/types/cart";

interface AddToCartData {
  userId: number;
  products: {
    id: number;
    quantity: number;
  }[];
}

export const addToCart = (data: AddToCartData) => {
  return api.post<Cart>("/carts/add", data);
};
