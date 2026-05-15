"use client";

import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

export default function CarritoPage() {
  const { items, updateQty, removeItem, clear, totalPrice, totalItems } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <ShoppingBag className="mx-auto h-16 w-16 text-neutral-300" />
        <h1 className="mt-6 text-2xl font-bold text-neutral-900">Tu carrito está vacío</h1>
        <p className="mt-2 text-neutral-500">Añade productos para empezar a comprar</p>
        <Link href="/catalogo" className="mt-8 inline-block">
          <Button>Ir al catálogo</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:py-16">
      <h1 className="text-3xl font-bold text-neutral-900">Carrito ({totalItems()})</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={`${item.id}-${item.size}-${item.color}`}
              className="flex gap-4 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100"
            >
              <div className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-neutral-100">
                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <h3 className="font-medium text-neutral-900">{item.name}</h3>
                  <p className="text-sm text-neutral-500">
                    {item.size} · {item.color}
                  </p>
                  <p className="mt-1 font-semibold">{formatPrice(item.price)}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQty(item.id, item.size, item.color, item.qty - 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-neutral-200 hover:bg-neutral-50"
                    >
                      <Minus className="h-3 w-3" />
                    </button>
                    <span className="w-6 text-center text-sm font-medium">{item.qty}</span>
                    <button
                      onClick={() => updateQty(item.id, item.size, item.color, item.qty + 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-full ring-1 ring-neutral-200 hover:bg-neutral-50"
                    >
                      <Plus className="h-3 w-3" />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id, item.size, item.color)}
                    className="text-neutral-400 hover:text-red-500 transition-colors"
                    aria-label="Eliminar"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
          <button onClick={clear} className="text-sm text-neutral-500 hover:text-red-500 transition-colors">
            Vaciar carrito
          </button>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100 h-fit">
          <h2 className="text-lg font-semibold">Resumen del pedido</h2>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-neutral-500">Subtotal</span>
              <span>{formatPrice(totalPrice())}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-neutral-500">Envío</span>
              <span className="text-green-600 font-medium">Gratis</span>
            </div>
            <div className="border-t border-neutral-100 pt-3 flex justify-between text-base font-semibold">
              <span>Total</span>
              <span>{formatPrice(totalPrice())}</span>
            </div>
          </div>
          <Button className="mt-6 w-full" size="lg">
            Finalizar compra <ArrowRight className="h-4 w-4" />
          </Button>
          <Link href="/catalogo" className="mt-4 block text-center text-sm text-brand-600 hover:underline">
            Seguir comprando
          </Link>
        </div>
      </div>
    </div>
  );
}
