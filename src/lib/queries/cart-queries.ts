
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

export const getUserCart = async () => {
  const data = await api.get<{ carts: Cart[] }>("/carts/user/1");

  return data.carts[0] || null;
};

export const updateCart = (cartId: number, products: {
  id: number;
  quantity: number;
}[]) => {
  return api.put<Cart>(`/carts/${cartId}`, {
    products,
  });
};