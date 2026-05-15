export type UserRole = "USER" | "EMPLOYEE" | "ADMIN";

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  image: string;
  category: string;
  sizes: string[];
  colors: string[];
  stock: number;
  featured: boolean;
}

export interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  size: string;
  color: string;
  image: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Order {
  id: string;
  customer: string;
  total: number;
  status: "pendiente" | "procesando" | "enviado" | "entregado";
  date: string;
}
