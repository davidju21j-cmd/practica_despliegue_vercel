"use client";

import { useState } from "react";
import { mockOrders } from "@/data/orders";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

const statuses = ["pendiente", "procesando", "enviado", "entregado"] as const;

export default function EmpleadoDashboardPage() {
  const [orders, setOrders] = useState(mockOrders);

  const updateStatus = (id: string, status: (typeof statuses)[number]) => {
    setOrders((prev) => prev.map((o) => (o.id === id ? { ...o, status } : o)));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold">Gestión de pedidos</h1>
      <p className="mt-1 text-neutral-500">Actualiza el estado de los pedidos</p>
      <div className="mt-8 space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-neutral-100">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-semibold">{order.id}</p>
                <p className="text-sm text-neutral-500">{order.customer} · {order.date}</p>
                <p className="mt-1 font-bold">{formatPrice(order.total)}</p>
              </div>
              <Badge>{order.status}</Badge>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {statuses.map((s) => (
                <Button
                  key={s}
                  size="sm"
                  variant={order.status === s ? "primary" : "outline"}
                  onClick={() => updateStatus(order.id, s)}
                >
                  {s}
                </Button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
