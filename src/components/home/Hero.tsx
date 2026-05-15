import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-neutral-900 text-white">
      <div className="absolute inset-0 bg-gradient-to-br from-neutral-900 via-neutral-800 to-brand-900/40" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:py-24 lg:py-32">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm backdrop-blur">
            <Sparkles className="h-4 w-4 text-brand-400" />
            Nueva colección 2026
          </div>
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
            Estilo urbano para cada momento
          </h1>
          <p className="mt-6 max-w-md text-lg text-neutral-300">
            Descubre prendas y accesorios modernos. Compra rápido desde cualquier dispositivo con
            envío en 24-48h.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/catalogo">
              <Button size="lg">
                Ver catálogo
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/productos">
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-neutral-900">
                Explorar todo
              </Button>
            </Link>
          </div>
          <div className="mt-10 flex gap-8 text-sm text-neutral-400">
            <div>
              <p className="text-2xl font-bold text-white">500+</p>
              <p>Productos</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">4.9★</p>
              <p>Valoración</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-white">24h</p>
              <p>Envío rápido</p>
            </div>
          </div>
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
          <Image
            src="https://images.unsplash.com/photo-1483985988350-763728e1935b?w=800&q=80"
            alt="Colección Moda Urban"
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
