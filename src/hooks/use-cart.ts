
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getUserCart, updateCart } from "@/lib/queries/cart-queries";
import { Cart } from "@/types/cart";

const CART_KEY = ["cart", 1];

export function useCart() {
    return useQuery({
        queryKey: CART_KEY,
        queryFn: getUserCart,
    });
}


export function useUpdateCart() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            cartId,
            products,
        }: {
            cartId: number;
            products: { id: number; quantity: number }[];
        }) => updateCart(cartId, products),

        onMutate: async ({ products }) => {
            await queryClient.cancelQueries({ queryKey: CART_KEY });

            const previousCart = queryClient.getQueryData<Cart | null>(CART_KEY);

            if (previousCart) {
                const updatedProducts = previousCart.products
                    .filter((product) =>
                        products.some((item) => item.id === product.id)
                    )
                    .map((product) => {
                        const item = products.find((p) => p.id === product.id)!;

                        return {
                            ...product,
                            quantity: item.quantity,
                            total: product.price * item.quantity,
                            discountedTotal:
                                product.price *
                                (1 - product.discountPercentage / 100) *
                                item.quantity,
                        };
                    });

                const updatedCart = {
                    ...previousCart,
                    products: updatedProducts,
                    total: updatedProducts.reduce((sum, p) => sum + p.total, 0),
                    discountedTotal: updatedProducts.reduce(
                        (sum, p) => sum + p.discountedTotal,
                        0
                    ),
                    totalProducts: updatedProducts.length,
                    totalQuantity: updatedProducts.reduce(
                        (sum, p) => sum + p.quantity,
                        0
                    ),
                };

                queryClient.setQueryData(CART_KEY, updatedCart);
            }

            return { previousCart };
        },

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: CART_KEY,
                refetchType: "none",
            });
        },

        onError: (_error, _variables, context) => {
            queryClient.setQueryData(CART_KEY, context?.previousCart);
        },
    });
}

