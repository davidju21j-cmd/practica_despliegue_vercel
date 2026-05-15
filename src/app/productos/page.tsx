"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { products } from "@/data/products";
import { ProductGrid } from "@/components/catalog/ProductGrid";
import { Input } from "@/components/ui/Input";

export default function ProductosPage() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return products;
    const q = search.toLowerCase();
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:py-16">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-neutral-900 md:text-4xl">Todos los productos</h1>
        <p className="mt-2 text-neutral-500">Encuentra exactamente lo que buscas</p>
      </div>
      <div className="relative mx-auto mb-10 max-w-xl">
        <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-neutral-400" />
        <Input
          type="search"
          placeholder="Buscar por nombre, categoría..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-12"
        />
      </div>
      <p className="mb-6 text-sm text-neutral-500">{filtered.length} productos</p>
      <ProductGrid products={filtered} />
    </div>
  );
}
