"use client";

import { products } from "@/data/products";
import { Badge } from "@/components/ui/Badge";

export default function EmpleadoInventarioPage() {
  const lowStock = products.filter((p) => p.stock < 20);

  return (
    <div>
      <h1 className="text-2xl font-bold">Inventario</h1>
      <p className="mt-1 text-neutral-500">
        {lowStock.length} productos con stock bajo
      </p>
      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {products.map((p) => (
          <div
            key={p.id}
            className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100"
          >
            <div>
              <p className="font-medium">{p.name}</p>
              <p className="text-sm text-neutral-500 capitalize">{p.category}</p>
            </div>
            <Badge variant={p.stock < 20 ? "warning" : "success"}>{p.stock} uds.</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
