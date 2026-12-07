import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { Star } from "lucide-react";
import { Card,CardContent, CardHeader,CardTitle,} from "@/components/ui/card";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Card className="overflow-hidden">
      <Link href={`/products/${product.id}`}>
        <div className="relative aspect-square">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover"
          />
        </div>

        <CardHeader>
          <CardTitle className="line-clamp-1 text-base">
            {product.title}
          </CardTitle>
        </CardHeader>
      </Link>

      <CardContent>
        <p className="text-sm text-muted-foreground">
          {product.category}
        </p>

        <div className="mt-2 flex items-center justify-between">
          <p className="font-semibold">${product.price}</p>
          <p className="flex items-center gap-1 text-sm">
            <Star size={14} className="fill-yellow-400 text-yellow-400" />
            {product.rating}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}