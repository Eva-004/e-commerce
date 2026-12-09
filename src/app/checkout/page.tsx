import CheckoutForm from "@/features/checkout/components/CheckoutForm";
import { getUserCart } from "@/lib/queries/cart-queries";
import { redirect } from "next/navigation";

export default async function CheckoutPage() {
  const cart = await getUserCart();
  if (!cart || cart.products.length === 0) {
    redirect("/cart");
  }
  return (
    <main className="container mx-auto px-4 py-10">
      <CheckoutForm />
    </main>
  );
}