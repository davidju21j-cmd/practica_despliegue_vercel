import type { Product } from "@/types";

export const products: Product[] = [
  {
    id: "1",
    name: "Camiseta Oversize Urban",
    slug: "camiseta-oversize-urban",
    description:
      "Camiseta de algodón orgánico con corte oversize. Perfecta para un look casual y moderno. Tejido suave y transpirable.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    category: "camisetas",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Negro", "Blanco", "Gris"],
    stock: 45,
    featured: true,
  },
  {
    id: "2",
    name: "Jeans Slim Fit Indigo",
    slug: "jeans-slim-fit-indigo",
    description:
      "Pantalón vaquero slim fit en denim premium. Elástico para mayor comodidad durante todo el día.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80",
    category: "pantalones",
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Índigo", "Negro"],
    stock: 30,
    featured: true,
  },
  {
    id: "3",
    name: "Sudadera con Capucha Premium",
    slug: "sudadera-capucha-premium",
    description:
      "Sudadera de felpa francesa con interior afelpado. Capucha ajustable y bolsillo canguro.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80",
    category: "sudaderas",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro", "Beige", "Verde oliva"],
    stock: 25,
    featured: true,
  },
  {
    id: "4",
    name: "Chaqueta Bomber Moderna",
    slug: "chaqueta-bomber-moderna",
    description:
      "Chaqueta bomber ligera con cierre frontal y bolsillos laterales. Ideal para entretiempo.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1551028711-00167b16eac5?w=800&q=80",
    category: "chaquetas",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro", "Azul marino"],
    stock: 18,
    featured: true,
  },
  {
    id: "5",
    name: "Vestido Midi Elegante",
    slug: "vestido-midi-elegante",
    description:
      "Vestido midi de corte fluido con cinturón ajustable. Tejido premium con caída perfecta.",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
    category: "vestidos",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Negro", "Burdeos", "Verde"],
    stock: 22,
    featured: false,
  },
  {
    id: "6",
    name: "Zapatillas Street Style",
    slug: "zapatillas-street-style",
    description:
      "Zapatillas urbanas con suela de goma antideslizante. Diseño minimalista y máximo confort.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80",
    category: "calzado",
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    colors: ["Blanco", "Negro", "Gris"],
    stock: 35,
    featured: true,
  },
  {
    id: "7",
    name: "Bolso Crossbody Cuero",
    slug: "bolso-crossbody-cuero",
    description:
      "Bolso bandolera de cuero sintético premium. Compartimentos interiores y cierre magnético.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d1288d?w=800&q=80",
    category: "accesorios",
    sizes: ["Único"],
    colors: ["Negro", "Camel", "Marrón"],
    stock: 40,
    featured: false,
  },
  {
    id: "8",
    name: "Gorra Dad Cap Classic",
    slug: "gorra-dad-cap-classic",
    description:
      "Gorra estilo dad cap con visera curva y cierre ajustable. Bordado minimalista.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=800&q=80",
    category: "accesorios",
    sizes: ["Único"],
    colors: ["Negro", "Blanco", "Azul"],
    stock: 50,
    featured: false,
  },
  {
    id: "9",
    name: "Polo Piqué Essential",
    slug: "polo-pique-essential",
    description:
      "Polo clásico de piqué de algodón. Cuello ribeteado y botones en tono.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1625910513411-5fe118b66d70?w=800&q=80",
    category: "camisetas",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Blanco", "Azul", "Negro"],
    stock: 38,
    featured: false,
  },
  {
    id: "10",
    name: "Pantalón Chino Slim",
    slug: "pantalon-chino-slim",
    description:
      "Pantalón chino de corte slim en algodón stretch. Versátil para look casual o smart casual.",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a0a?w=800&q=80",
    category: "pantalones",
    sizes: ["28", "30", "32", "34", "36"],
    colors: ["Beige", "Azul", "Verde"],
    stock: 28,
    featured: false,
  },
  {
    id: "11",
    name: "Bufanda Lana Merino",
    slug: "bufanda-lana-merino",
    description:
      "Bufanda tejida en lana merino extra suave. Perfecta para los meses fríos.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1520903928313-86aa214d86d7?w=800&q=80",
    category: "accesorios",
    sizes: ["Único"],
    colors: ["Gris", "Camel", "Burgundy"],
    stock: 32,
    featured: false,
  },
  {
    id: "12",
    name: "Blazer Estructurado",
    slug: "blazer-estructurado",
    description:
      "Blazer entallado con solapas clásicas. Ideal para ocasiones formales o looks smart.",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
    category: "chaquetas",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Negro", "Gris", "Azul marino"],
    stock: 15,
    featured: true,
  },
];

export const categories = [
  { id: "todos", label: "Todos", icon: "✨" },
  { id: "camisetas", label: "Camisetas", icon: "👕" },
  { id: "pantalones", label: "Pantalones", icon: "👖" },
  { id: "sudaderas", label: "Sudaderas", icon: "🧥" },
  { id: "chaquetas", label: "Chaquetas", icon: "🧥" },
  { id: "vestidos", label: "Vestidos", icon: "👗" },
  { id: "calzado", label: "Calzado", icon: "👟" },
  { id: "accesorios", label: "Accesorios", icon: "👜" },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
