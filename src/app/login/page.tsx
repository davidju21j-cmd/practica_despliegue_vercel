"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/store/auth-store";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const login = useAuthStore((s) => s.login);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const ok = login(email, password);
    if (!ok) {
      setError("Credenciales incorrectas");
      return;
    }
    const user = useAuthStore.getState().user;
    if (user?.role === "ADMIN") router.push("/dashboard/admin");
    else if (user?.role === "EMPLOYEE") router.push("/dashboard/empleado");
    else router.push("/productos");
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-neutral-900">Iniciar sesión</h1>
        <p className="mt-2 text-neutral-500">Accede a tu cuenta ModaUrban</p>
      </div>
      <form onSubmit={handleSubmit} className="mt-10 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Email</label>
          <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="tu@email.com" required />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Contraseña</label>
          <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required />
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <Button type="submit" className="w-full" size="lg">
          Entrar
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-neutral-500">
        ¿No tienes cuenta?{" "}
        <Link href="/registro" className="font-medium text-brand-600 hover:underline">
          Regístrate
        </Link>
      </p>
      <div className="mt-8 rounded-2xl bg-neutral-100 p-4 text-xs text-neutral-600">
        <p className="font-medium mb-2">Cuentas demo:</p>
        <p>Admin: admin@modaurban.com / admin123</p>
        <p>Empleado: empleado@modaurban.com / empleado123</p>
        <p>Usuario: usuario@modaurban.com / usuario123</p>
      </div>
    </div>
  );
}
