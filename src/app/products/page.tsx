
import { getProducts } from "@/lib/queries/product-queries";
import ProductCard from "@/components/products/ProductCard";

export default async function ProductsPage() {
  const data = await getProducts();

  return (
    <main className="mx-auto w-11/12 px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">All Products</h1>
        <p className="mt-2 text-muted-foreground">
          Explore our latest products.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
        {data.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </main>
  );
}
