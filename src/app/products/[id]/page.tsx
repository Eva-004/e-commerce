
import { getProduct } from "@/lib/queries/product-queries";
import ProductDetails from "@/components/product-details/ProductDetails";

export default async function ProductDetailsPage({params}: {params: Promise<{ id: string }>}) {
  const { id } = await params;
  const product = await getProduct(id);

  return (
    <main className="mx-auto w-11/12 px-4 py-10">
      <ProductDetails product={product} />
    </main>
  );
}
