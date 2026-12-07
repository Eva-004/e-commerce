
import Image from "next/image";
import { CartProduct } from "@/types/cart";
import { Button } from "@/components/ui/button";

interface CartItemProps {
  product: CartProduct;
  onUpdate: (quantity: number) => void;
  onRemove: () => void;
}

export default function CartItem({
  product,
  onUpdate,
  onRemove,
}: CartItemProps) {
  return (
    <div className="flex flex-col gap-4 rounded-lg border p-4 sm:flex-row">
      <div className="relative h-24 w-24 shrink-0">
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="96px"
          className="rounded-md object-cover"
        />
      </div>

      <div className="flex-1">
        <h3 className="font-semibold">{product.title}</h3>

        <p className="mt-2 font-medium">
          ${product.price}
        </p>

        <div className="mt-3 flex items-center gap-3">
          <Button
            size="sm"
            variant="outline"
            disabled={product.quantity <= 1}
            onClick={() => onUpdate(product.quantity - 1)}
          >
            -
          </Button>

          <span>{product.quantity}</span>

          <Button
            size="sm"
            variant="outline"
            onClick={() => onUpdate(product.quantity + 1)}
          >
            +
          </Button>

          <Button
            size="sm"
            variant="destructive"
            onClick={onRemove}
          >
            Remove
          </Button>
        </div>
      </div>

      <p className="font-semibold">
        ${(product.price * product.quantity).toFixed(2)}
      </p>
    </div>
  );
}
