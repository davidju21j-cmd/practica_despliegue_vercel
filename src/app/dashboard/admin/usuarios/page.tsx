"use client";

import { Badge } from "@/components/ui/Badge";

const users = [
  { id: "1", name: "Admin Principal", email: "admin@modaurban.com", role: "ADMIN" },
  { id: "2", name: "Empleado Tienda", email: "empleado@modaurban.com", role: "EMPLOYEE" },
  { id: "3", name: "Usuario Demo", email: "usuario@modaurban.com", role: "USER" },
  { id: "4", name: "María García", email: "maria@email.com", role: "USER" },
  { id: "5", name: "Carlos López", email: "carlos@email.com", role: "USER" },
];

export default function AdminUsuariosPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Usuarios</h1>
      <p className="mt-1 text-neutral-500">{users.length} usuarios registrados</p>
      <div className="mt-8 space-y-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm ring-1 ring-neutral-100"
          >
            <div>
              <p className="font-medium">{user.name}</p>
              <p className="text-sm text-neutral-500">{user.email}</p>
            </div>
            <Badge variant={user.role === "ADMIN" ? "brand" : "default"}>{user.role}</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
