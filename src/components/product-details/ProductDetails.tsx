"use client";

import Image from "next/image";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Star, Minus, Plus } from "lucide-react";
import { Product } from "@/types/product";
import { addToCart } from "@/lib/queries/cart-queries";
import VariantSelector from "./VariantSelector";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { Cart } from "@/types/cart";

interface ProductProps {
    product: Product;
}

export default function ProductDetails({ product }: ProductProps) {
    const queryClient = useQueryClient();
    const router = useRouter();

    const [variant, setVariant] = useState("Standard");
    const [quantity, setQuantity] = useState(1);

    const mutation = useMutation({
        mutationFn: addToCart,

        onSuccess: (cart: Cart) => {
            queryClient.setQueryData(["cart", 1], cart);
            router.push("/cart");
        },
        onError: () => {
            toast.error("Failed to add product to cart.");
        },
    });

    const handleAddToCart = () => {
        mutation.mutate({
            userId: 1,
            products: [
                {
                    id: product.id,
                    quantity,
                },
            ],
        });
    };

    return (
        <div className="grid gap-10 md:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-muted">
                <Image
                    src={product.thumbnail}
                    alt={product.title}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain"
                />
            </div>

            <div className="space-y-5">
                <p className="text-sm capitalize text-muted-foreground">
                    {product.category}
                </p>

                <h1 className="text-3xl font-bold">{product.title}</h1>

                <p className="text-muted-foreground">
                    {product.description}
                </p>

                <div className="flex items-center gap-3">
                    <p className="text-2xl font-bold">
                        ${product.price}
                    </p>
                    <span className="text-sm text-green-600">
                        {product.discountPercentage}% OFF
                    </span>
                </div>

                <p className="flex items-center gap-1">
                    <Star size={16} className="fill-yellow-400 text-yellow-400" />
                    {product.rating} / 5
                </p>

                <p>Stock: {product.stock}</p>

                <VariantSelector
                    selected={variant}
                    onSelect={setVariant}
                />

                <div>
                    <h3 className="mb-3 font-medium">Quantity</h3>

                    <div className="flex items-center gap-4">
                        <Button
                            variant="outline"
                            disabled={quantity <= 1}
                            onClick={() => setQuantity(quantity - 1)}
                        >
                            <Minus size={16} />
                        </Button>

                        <span>{quantity}</span>

                        <Button
                            variant="outline"
                            disabled={quantity >= product.stock}
                            onClick={() => setQuantity(quantity + 1)}
                        >
                            <Plus size={16} />
                        </Button>
                    </div>
                </div>

                <Button
                    className="w-full"
                    disabled={mutation.isPending || product.stock === 0}
                    onClick={handleAddToCart}
                >
                    {mutation.isPending ? "Adding..." : "Add to Cart"}
                </Button>
            </div>
        </div>
    );
}