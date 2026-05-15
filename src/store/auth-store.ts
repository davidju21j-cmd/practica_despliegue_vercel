"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { User, UserRole } from "@/types";

interface AuthStore {
  user: User | null;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
}

const DEMO_USERS: Record<string, { password: string; user: User }> = {
  "admin@modaurban.com": {
    password: "admin123",
    user: { id: "1", name: "Admin Principal", email: "admin@modaurban.com", role: "ADMIN" },
  },
  "empleado@modaurban.com": {
    password: "empleado123",
    user: { id: "2", name: "Empleado Tienda", email: "empleado@modaurban.com", role: "EMPLOYEE" },
  },
  "usuario@modaurban.com": {
    password: "usuario123",
    user: { id: "3", name: "Usuario Demo", email: "usuario@modaurban.com", role: "USER" },
  },
};

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      login: (email, password) => {
        const demo = DEMO_USERS[email.toLowerCase()];
        if (demo && demo.password === password) {
          set({ user: demo.user });
          return true;
        }
        return false;
      },
      register: (name, email) => {
        const newUser: User = {
          id: Date.now().toString(),
          name,
          email: email.toLowerCase(),
          role: "USER" as UserRole,
        };
        set({ user: newUser });
        return true;
      },
      logout: () => set({ user: null }),
    }),
    { name: "moda-urban-auth" }
  )
);
