import { Suspense } from "react";
import { CatalogClient } from "@/components/catalog/CatalogClient";

export const metadata = {
  title: "Catálogo | ModaUrban",
  description: "Explora nuestro catálogo de ropa y accesorios modernos.",
};

export default function CatalogoPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:py-16">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-neutral-900 md:text-4xl">Catálogo</h1>
        <p className="mt-2 text-neutral-500">Encuentra tu estilo entre nuestras colecciones</p>
      </div>
      <Suspense fallback={<p className="text-neutral-500">Cargando catálogo...</p>}>
        <CatalogClient />
      </Suspense>
    </div>
  );
}
