"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { Badge } from "@/components/ui/Badge";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      size: product.sizes[0],
      color: product.colors[0],
      image: product.image,
    });
  };

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
      <Link href={`/producto/${product.slug}`} className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {product.featured && (
          <div className="absolute left-3 top-3">
            <Badge variant="brand">Destacado</Badge>
          </div>
        )}
        <button
          onClick={handleQuickAdd}
          className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-neutral-900 opacity-0 shadow-md backdrop-blur transition-all duration-200 group-hover:opacity-100 hover:bg-brand-600 hover:text-white"
          aria-label="Añadir al carrito"
        >
          <ShoppingBag className="h-4 w-4" />
        </button>
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs font-medium uppercase tracking-wider text-neutral-400">
          {product.category}
        </p>
        <Link href={`/producto/${product.slug}`}>
          <h3 className="mt-1 font-medium text-neutral-900 line-clamp-2 hover:text-brand-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="mt-2 text-lg font-semibold text-neutral-900">{formatPrice(product.price)}</p>
      </div>
    </article>
  );
}
