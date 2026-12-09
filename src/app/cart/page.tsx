
"use client";

import { useCart, useUpdateCart } from "@/hooks/use-cart";
import CartItem from "@/components/cart/CartItem";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CartPage() {
  const { data: cart, isLoading, isError } = useCart();
  const mutation = useUpdateCart();

  if (isLoading) return <p className="p-10">Loading cart...</p>;

  if (isError) return <p className="p-10">Failed to load cart.</p>;

  if (!cart || cart.products.length === 0) {
    return (
      <main className="mx-auto max-w-7xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold">Your Cart is Empty</h1>
        <p className="mt-3 text-muted-foreground">
          Add some products to your cart.
        </p>
      </main>
    );
  }

  const handleUpdate = (productId: number, quantity: number) => {
    mutation.mutate({
      cartId: cart.id,
      products: cart.products.map((product) => ({
        id: product.id,
        quantity: product.id === productId ? quantity : product.quantity,
      })),
    });
  };

  const handleRemove = (productId: number) => {
    mutation.mutate({
      cartId: cart.id,
      products: cart.products
        .filter((product) => product.id !== productId)
        .map((product) => ({
          id: product.id,
          quantity: product.quantity,
        })),
    });
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold">Shopping Cart</h1>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {cart.products.map((product) => (
            <CartItem
              key={product.id}
              product={product}
              onUpdate={(quantity) => handleUpdate(product.id, quantity)}
              onRemove={() => handleRemove(product.id)}
            />
          ))}
        </div>

        <Card className="h-fit">
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="flex justify-between">
              <span>Total Products</span>
              <span>{cart.totalProducts}</span>
            </div>

            <div className="flex justify-between">
              <span>Total Quantity</span>
              <span>{cart.totalQuantity}</span>
            </div>

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${cart.total.toFixed(2)}</span>
            </div>

            <div className="flex justify-between border-t pt-4 font-bold">
              <span>Total</span>
              <span>${cart.discountedTotal.toFixed(2)}</span>
            </div>
            <Button  className="w-full">
              <Link href="/checkout">
                Checkout
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
