import Link from "next/link";
import { categories } from "@/data/products";

export function Categories() {
  const displayCategories = categories.filter((c) => c.id !== "todos");
  return (
    <section className="bg-neutral-50 py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center">
          <p className="text-sm font-medium uppercase tracking-widest text-brand-600">Categorías</p>
          <h2 className="mt-2 text-3xl font-bold text-neutral-900 md:text-4xl">Explora por estilo</h2>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {displayCategories.map((cat) => (
            <Link
              key={cat.id}
              href={`/catalogo?categoria=${cat.id}`}
              className="group flex flex-col items-center rounded-2xl bg-white p-6 shadow-sm ring-1 ring-neutral-100 transition-all hover:shadow-md hover:-translate-y-1"
            >
              <span className="text-4xl transition-transform group-hover:scale-110">{cat.icon}</span>
              <span className="mt-3 font-medium text-neutral-900">{cat.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
