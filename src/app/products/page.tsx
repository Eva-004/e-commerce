
import { Suspense } from "react";
import ProductList from "@/components/products/ProductList";

export default function ProductsPage() {
  return (
    <Suspense fallback={<p className="p-10">Loading products...</p>}>
      <ProductList />
    </Suspense>
  );
}
