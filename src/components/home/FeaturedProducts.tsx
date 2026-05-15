import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFeaturedProducts } from "@/data/products";
import { ProductGrid } from "@/components/catalog/ProductGrid";

export function FeaturedProducts() {
  const featured = getFeaturedProducts().slice(0, 4);
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:py-24">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-brand-600">Destacados</p>
          <h2 className="mt-2 text-3xl font-bold text-neutral-900 md:text-4xl">Lo más popular</h2>
        </div>
        <Link
          href="/catalogo"
          className="hidden items-center gap-1 text-sm font-medium text-neutral-600 hover:text-brand-600 sm:flex"
        >
          Ver todos <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
      <div className="mt-10">
        <ProductGrid products={featured} />
      </div>
      <Link
        href="/catalogo"
        className="mt-8 flex items-center justify-center gap-1 text-sm font-medium text-brand-600 sm:hidden"
      >
        Ver todos los productos <ArrowRight className="h-4 w-4" />
      </Link>
    </section>
  );
}
