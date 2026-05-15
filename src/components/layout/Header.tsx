"use client";

import Link from "next/link";
import { useState } from "react";
import { ShoppingBag, Menu, X, User, Search } from "lucide-react";
import { useCartStore } from "@/store/cart-store";
import { useAuthStore } from "@/store/auth-store";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/productos", label: "Productos" },
  { href: "/contacto", label: "Contacto" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const totalItems = useCartStore((s) => s.totalItems());
  const user = useAuthStore((s) => s.user);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-100 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-18">
        <Link href="/" className="text-xl font-bold tracking-tight text-neutral-900">
          Moda<span className="text-brand-600">Urban</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-neutral-600 transition-colors hover:text-brand-600"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/productos"
            className="hidden rounded-full p-2 text-neutral-600 hover:bg-neutral-100 sm:flex"
            aria-label="Buscar"
          >
            <Search className="h-5 w-5" />
          </Link>

          {user ? (
            <Link
              href={
                user.role === "ADMIN"
                  ? "/dashboard/admin"
                  : user.role === "EMPLOYEE"
                    ? "/dashboard/empleado"
                    : "/productos"
              }
              className="hidden rounded-full p-2 text-neutral-600 hover:bg-neutral-100 sm:flex"
            >
              <User className="h-5 w-5" />
            </Link>
          ) : (
            <Link
              href="/login"
              className="hidden rounded-full px-4 py-2 text-sm font-medium text-neutral-600 hover:text-brand-600 sm:block"
            >
              Iniciar sesión
            </Link>
          )}

          <Link
            href="/carrito"
            className="relative rounded-full p-2 text-neutral-600 hover:bg-neutral-100"
            aria-label="Carrito"
          >
            <ShoppingBag className="h-5 w-5" />
            {totalItems > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-full p-2 text-neutral-600 hover:bg-neutral-100 md:hidden"
            aria-label="Menú"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "overflow-hidden border-t border-neutral-100 bg-white transition-all md:hidden",
          mobileOpen ? "max-h-96" : "max-h-0"
        )}
      >
        <nav className="flex flex-col gap-1 px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-4 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={user ? "/dashboard/admin" : "/login"}
            onClick={() => setMobileOpen(false)}
            className="rounded-lg px-4 py-3 text-sm font-medium text-brand-600 hover:bg-brand-50"
          >
            {user ? `Hola, ${user.name}` : "Iniciar sesión"}
          </Link>
        </nav>
      </div>
    </header>
  );
}
