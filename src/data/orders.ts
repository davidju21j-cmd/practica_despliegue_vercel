import type { Order } from "@/types";

export const mockOrders: Order[] = [
  { id: "ORD-001", customer: "María García", total: 129.98, status: "pendiente", date: "2026-05-14" },
  { id: "ORD-002", customer: "Carlos López", total: 89.99, status: "procesando", date: "2026-05-14" },
  { id: "ORD-003", customer: "Ana Martínez", total: 199.97, status: "enviado", date: "2026-05-13" },
  { id: "ORD-004", customer: "Pedro Sánchez", total: 59.99, status: "entregado", date: "2026-05-12" },
  { id: "ORD-005", customer: "Laura Ruiz", total: 149.98, status: "pendiente", date: "2026-05-15" },
  { id: "ORD-006", customer: "Miguel Torres", total: 79.99, status: "procesando", date: "2026-05-15" },
];
