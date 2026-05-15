"use client";

import { Package, ShoppingCart, Users, TrendingUp } from "lucide-react";
import { products } from "@/data/products";
import { mockOrders } from "@/data/orders";
import { formatPrice } from "@/lib/utils";

const stats = [
  { label: "Productos", value: products.length, icon: Package, color: "bg-blue-100 text-blue-600" },
  { label: "Pedidos", value: mockOrders.length, icon: ShoppingCart, color: "bg-green-100 text-green-600" },
  { label: "Pendientes", value: mockOrders.filter((o) => o.status === "pendiente").length, icon: TrendingUp, color: "bg-amber-100 text-amber-600" },
  { label: "Usuarios", value: 128, icon: Users, color: "bg-purple-100 text-purple-600" },
];

export default function AdminDashboardPage() {
  const totalSales = mockOrders.reduce((s, o) => s + o.total, 0);

  return (
    <div>
      <h1 className="text-2xl font-bold text-neutral-900 md:text-3xl">Panel de administración</h1>
      <p className="mt-1 text-neutral-500">Resumen general de la tienda</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100">
              <div className={`inline-flex rounded-xl p-3 ${stat.color}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-4 text-2xl font-bold">{stat.value}</p>
              <p className="text-sm text-neutral-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100">
          <h2 className="font-semibold">Ventas totales</h2>
          <p className="mt-2 text-3xl font-bold text-brand-600">{formatPrice(totalSales)}</p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100">
          <h2 className="font-semibold mb-4">Pedidos recientes</h2>
          <div className="space-y-3">
            {mockOrders.slice(0, 4).map((order) => (
              <div key={order.id} className="flex items-center justify-between text-sm">
                <span className="font-medium">{order.id}</span>
                <span className="text-neutral-500">{order.customer}</span>
                <span className="font-medium">{formatPrice(order.total)}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
