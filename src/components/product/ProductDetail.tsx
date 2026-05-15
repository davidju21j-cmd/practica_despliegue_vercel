"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Minus, Plus, ArrowLeft, Check } from "lucide-react";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { products } from "@/data/products";

interface ProductDetailProps {
  product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [size, setSize] = useState(product.sizes[0]);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const handleAdd = () => {
    addItem({ id: product.id, name: product.name, price: product.price, size, color, image: product.image, qty });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:py-16">
      <Link href="/catalogo" className="inline-flex items-center gap-2 text-sm text-neutral-500 hover:text-brand-600 mb-8">
        <ArrowLeft className="h-4 w-4" /> Volver al catálogo
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-[3/4] overflow-hidden rounded-3xl bg-neutral-100">
          <Image src={product.image} alt={product.name} fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 50vw" />
        </div>

        <div>
          <Badge variant="brand" className="mb-4">{product.category}</Badge>
          <h1 className="text-3xl font-bold text-neutral-900 md:text-4xl">{product.name}</h1>
          <p className="mt-4 text-2xl font-semibold">{formatPrice(product.price)}</p>
          <p className="mt-6 text-neutral-600 leading-relaxed">{product.description}</p>

          <div className="mt-8">
            <p className="text-sm font-medium text-neutral-900 mb-3">Talla</p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`rounded-xl px-4 py-2 text-sm font-medium ring-1 transition-all ${
                    size === s ? "bg-neutral-900 text-white ring-neutral-900" : "bg-white text-neutral-700 ring-neutral-200 hover:ring-neutral-400"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm font-medium text-neutral-900 mb-3">Color</p>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`rounded-xl px-4 py-2 text-sm font-medium ring-1 transition-all ${
                    color === c ? "bg-brand-600 text-white ring-brand-600" : "bg-white text-neutral-700 ring-neutral-200 hover:ring-brand-300"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm font-medium text-neutral-900 mb-3">Cantidad</p>
            <div className="flex items-center gap-3">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-neutral-200 hover:bg-neutral-50">
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-8 text-center font-medium">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="flex h-10 w-10 items-center justify-center rounded-full ring-1 ring-neutral-200 hover:bg-neutral-50">
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <p className="mt-4 text-sm text-neutral-500">{product.stock > 0 ? `${product.stock} unidades disponibles` : "Agotado"}</p>

          <Button onClick={handleAdd} size="lg" className="mt-8 w-full sm:w-auto" disabled={product.stock === 0}>
            {added ? <><Check className="h-5 w-5" /> Añadido al carrito</> : <><ShoppingBag className="h-5 w-5" /> Añadir al carrito</>}
          </Button>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-bold text-neutral-900">También te puede gustar</h2>
          <div className="mt-8">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </div>
  );
}
