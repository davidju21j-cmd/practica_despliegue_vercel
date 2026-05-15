"use client";

import { mockOrders } from "@/data/orders";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

const statusVariant: Record<string, "default" | "brand" | "success" | "warning"> = {
  pendiente: "warning",
  procesando: "brand",
  enviado: "default",
  entregado: "success",
};

export default function AdminPedidosPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Pedidos</h1>
      <p className="mt-1 text-neutral-500">Gestiona todos los pedidos de la tienda</p>
      <div className="mt-8 space-y-3">
        {mockOrders.map((order) => (
          <div
            key={order.id}
            className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100 sm:flex-row sm:items-center sm:justify-between"
          >
            <div>
              <p className="font-semibold">{order.id}</p>
              <p className="text-sm text-neutral-500">{order.customer}</p>
            </div>
            <p className="text-sm text-neutral-400">{order.date}</p>
            <Badge variant={statusVariant[order.status]}>{order.status}</Badge>
            <p className="font-semibold">{formatPrice(order.total)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
