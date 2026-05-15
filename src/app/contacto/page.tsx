import { Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contacto | ModaUrban",
  description: "Contáctanos para cualquier consulta sobre pedidos, productos o devoluciones.",
};

export default function ContactoPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:py-16">
      <div className="mb-12 text-center">
        <h1 className="text-3xl font-bold text-neutral-900 md:text-4xl">Contacto</h1>
        <p className="mt-2 text-neutral-500">Estamos aquí para ayudarte</p>
      </div>
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-6">
          <div className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100">
            <Mail className="h-6 w-6 shrink-0 text-brand-600" />
            <div>
              <p className="font-medium">Email</p>
              <p className="text-sm text-neutral-500">info@modaurban.com</p>
            </div>
          </div>
          <div className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100">
            <Phone className="h-6 w-6 shrink-0 text-brand-600" />
            <div>
              <p className="font-medium">Teléfono</p>
              <p className="text-sm text-neutral-500">+34 900 123 456</p>
            </div>
          </div>
          <div className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100">
            <MapPin className="h-6 w-6 shrink-0 text-brand-600" />
            <div>
              <p className="font-medium">Dirección</p>
              <p className="text-sm text-neutral-500">Calle Moda 123, 28001 Madrid</p>
            </div>
          </div>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100 md:p-8">
          <h2 className="text-xl font-semibold mb-6">Envíanos un mensaje</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
