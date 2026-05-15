"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSent(true);
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <div className="rounded-3xl bg-brand-600 px-6 py-12 text-center text-white md:px-12 md:py-16">
        <h2 className="text-2xl font-bold md:text-3xl">Únete a nuestra newsletter</h2>
        <p className="mx-auto mt-3 max-w-md text-brand-100">
          Recibe ofertas exclusivas, novedades y un 10% de descuento en tu primera compra.
        </p>
        {sent ? (
          <p className="mt-6 text-lg font-medium">¡Gracias por suscribirte! 🎉</p>
        ) : (
          <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <Input
              type="email"
              placeholder="tu@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1"
            />
            <Button type="submit" variant="secondary" className="shrink-0">
              Suscribirme
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
