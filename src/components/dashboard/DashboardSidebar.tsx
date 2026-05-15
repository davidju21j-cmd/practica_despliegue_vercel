"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Users, ShoppingCart, LogOut, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuthStore } from "@/store/auth-store";
import { cn } from "@/lib/utils";

const adminLinks = [
  { href: "/dashboard/admin", label: "Resumen", icon: LayoutDashboard },
  { href: "/dashboard/admin/productos", label: "Productos", icon: Package },
  { href: "/dashboard/admin/pedidos", label: "Pedidos", icon: ShoppingCart },
  { href: "/dashboard/admin/usuarios", label: "Usuarios", icon: Users },
];

const employeeLinks = [
  { href: "/dashboard/empleado", label: "Pedidos", icon: ShoppingCart },
  { href: "/dashboard/empleado/inventario", label: "Inventario", icon: Package },
];

interface DashboardSidebarProps {
  variant: "admin" | "employee";
}

export function DashboardSidebar({ variant }: DashboardSidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuthStore();
  const links = variant === "admin" ? adminLinks : employeeLinks;

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed left-4 top-20 z-40 rounded-lg bg-neutral-900 p-2 text-white lg:hidden"
        aria-label="Abrir menú"
      >
        <Menu className="h-5 w-5" />
      </button>

      {open && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setOpen(false)} />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-50 flex h-full w-64 flex-col bg-neutral-900 text-white transition-transform lg:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex items-center justify-between p-6">
          <Link href="/" className="text-lg font-bold">
            Moda<span className="text-brand-400">Urban</span>
          </Link>
          <button onClick={() => setOpen(false)} className="lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>
        <p className="px-6 text-xs text-neutral-400">{variant === "admin" ? "Panel Admin" : "Panel Empleado"}</p>
        <nav className="mt-6 flex-1 space-y-1 px-3">
          {links.map((link) => {
            const Icon = link.icon;
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                  active ? "bg-brand-600 text-white" : "text-neutral-300 hover:bg-neutral-800"
                )}
              >
                <Icon className="h-4 w-4" />
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="border-t border-neutral-800 p-4">
          <p className="truncate px-2 text-sm text-neutral-400">{user?.name}</p>
          <button
            onClick={() => logout()}
            className="mt-3 flex w-full items-center gap-2 rounded-xl px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-800"
          >
            <LogOut className="h-4 w-4" /> Cerrar sesión
          </button>
        </div>
      </aside>
    </>
  );
}
