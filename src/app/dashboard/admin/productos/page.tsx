"use client";

import Image from "next/image";
import { products } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

export default function AdminProductosPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Gestión de productos</h1>
      <p className="mt-1 text-neutral-500">{products.length} productos en catálogo</p>
      <div className="mt-8 overflow-x-auto rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-neutral-100 text-left text-neutral-500">
              <th className="p-4">Producto</th>
              <th className="p-4 hidden sm:table-cell">Categoría</th>
              <th className="p-4">Precio</th>
              <th className="p-4 hidden md:table-cell">Stock</th>
              <th className="p-4">Estado</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-neutral-50 hover:bg-neutral-50">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 overflow-hidden rounded-lg bg-neutral-100">
                      <Image src={p.image} alt={p.name} fill className="object-cover" sizes="40px" />
                    </div>
                    <span className="font-medium">{p.name}</span>
                  </div>
                </td>
                <td className="p-4 hidden sm:table-cell capitalize">{p.category}</td>
                <td className="p-4">{formatPrice(p.price)}</td>
                <td className="p-4 hidden md:table-cell">{p.stock}</td>
                <td className="p-4">
                  <Badge variant={p.stock > 10 ? "success" : "warning"}>
                    {p.stock > 10 ? "Disponible" : "Stock bajo"}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
