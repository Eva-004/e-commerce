
"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useProducts, useCategories } from "@/hooks/use-products";
import ProductCard from "./ProductCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function ProductList() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const search = searchParams.get("search") || "";
    const category = searchParams.get("category") || "";
    const sortBy = searchParams.get("sortBy") || "";
    const order = searchParams.get("order") || "";
    const page = Number(searchParams.get("page")) || 1;

    const limit = 12;
    const skip = (page - 1) * limit;

    const { data, isLoading, isError } = useProducts({
        search,
        category,
        sortBy,
        order,
        limit,
        skip,
    });

    const { data: categories } = useCategories();

    const updateParams = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());

        if (value) {
            params.set(key, value);
        } else {
            params.delete(key);
        }

        if (key === "search" && value) {
            params.delete("category");
        }

        if (key === "category" && value) {
            params.delete("search");
        }

        if (key !== "page") {
            params.set("page", "1");
        }

        router.push(`/products?${params.toString()}`);
    };

    if (isLoading) return <p>Loading products...</p>;
    if (isError) return <p>Failed to load products.</p>;

    return (
        <main className="mx-auto w-11/12 px-4 py-10">
            <h1 className="mb-8 text-3xl font-bold">All Products</h1>

            <div className="mb-8 flex flex-wrap gap-4">
                <Input
                    placeholder="Search products..."
                    defaultValue={search}
                    onChange={(e) => updateParams("search", e.target.value)}
                    className="max-w-xs"
                />

                <select
                    value={category}
                    onChange={(e) => updateParams("category", e.target.value)}
                    className="rounded-md border px-3"
                >
                    <option value="">All Categories</option>
                    {categories?.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>

                <select
                    value={sortBy ? `${sortBy}-${order}` : ""}
                    onChange={(e) => {
                        const [field, direction] = e.target.value.split("-");
                        const params = new URLSearchParams(searchParams.toString());

                        if (field) {
                            params.set("sortBy", field);
                            params.set("order", direction);
                        } else {
                            params.delete("sortBy");
                            params.delete("order");
                        }

                        params.set("page", "1");
                        router.push(`/products?${params.toString()}`);
                    }}
                    className="rounded-md border px-3"
                >
                    <option value="">Default Sorting</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating-desc">Top Rated</option>
                </select>
            </div>

            {data?.products.length ? (
                <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
                    {data.products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <p>No products found.</p>
            )}

            <div className="mt-8 flex items-center justify-center gap-4">
                <Button
                    variant="outline"
                    disabled={page === 1}
                    onClick={() => updateParams("page", String(page - 1))}
                >
                    Previous
                </Button>

                <span>Page {page} of {Math.ceil((data?.total || 0) / limit)}</span>

                <Button
                    variant="outline"
                    disabled={skip + limit >= (data?.total || 0)}
                    onClick={() => updateParams("page", String(page + 1))}
                >
                    Next
                </Button>
            </div>
        </main>
    );
}
