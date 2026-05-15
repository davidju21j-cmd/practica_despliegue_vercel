"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { CheckCircle } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Mínimo 2 caracteres"),
  email: z.string().email("Email inválido"),
  subject: z.string().min(5, "Mínimo 5 caracteres"),
  message: z.string().min(20, "Mínimo 20 caracteres"),
});

type FormData = z.infer<typeof schema>;

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    const res = await fetch("/api/contacto", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      setSent(true);
      reset();
    }
  };

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-2xl bg-green-50 p-8 text-center">
        <CheckCircle className="h-12 w-12 text-green-600" />
        <p className="mt-4 text-lg font-medium text-green-800">¡Mensaje enviado!</p>
        <p className="mt-1 text-green-600">Te responderemos en menos de 24 horas.</p>
        <Button variant="ghost" className="mt-4" onClick={() => setSent(false)}>
          Enviar otro mensaje
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-sm font-medium">Nombre</label>
        <Input {...register("name")} placeholder="Tu nombre" />
        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>}
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium">Email</label>
        <Input {...register("email")} type="email" placeholder="tu@email.com" />
        {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>}
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium">Asunto</label>
        <Input {...register("subject")} placeholder="¿En qué podemos ayudarte?" />
        {errors.subject && <p className="mt-1 text-xs text-red-500">{errors.subject.message}</p>}
      </div>
      <div>
        <label className="mb-1.5 block text-sm font-medium">Mensaje</label>
        <textarea
          {...register("message")}
          rows={5}
          placeholder="Escribe tu mensaje..."
          className="w-full rounded-xl border border-neutral-200 bg-white px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
        {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message.message}</p>}
      </div>
      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting ? "Enviando..." : "Enviar mensaje"}
      </Button>
    </form>
  );
}
