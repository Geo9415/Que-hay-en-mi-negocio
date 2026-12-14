// Datos demo de Fase 1 (La Sierpe). En Fase 2 estas consultas leerán
// Prisma/Postgres; la forma de los objetos ya imita el schema.

export type Category = { name: string; slug: string; icon: string };
export type Product = {
  id: string;
  name: string;
  description?: string;
  emoji: string;
  price?: number;
  unit?: string;
  isAvailable: boolean;
  categorySlug: string;
};
export type Business = {
  slug: string;
  name: string;
  emoji: string;
  description: string;
  address: string;
  city: string;
  whatsapp: string;
  openingHours: string;
  categorySlugs: string[];
  products: Product[];
};

export const categories: Category[] = [
  { name: "Pollos y carnes", slug: "pollos-y-carnes", icon: "🍗" },
  { name: "Verduras y frutas", slug: "verduras-y-frutas", icon: "🥬" },
  { name: "Panadería", slug: "panaderia", icon: "🍞" },
  { name: "Lácteos y huevos", slug: "lacteos-y-huevos", icon: "🥚" },
  { name: "Abarrotes", slug: "abarrotes", icon: "🛒" },
  { name: "Comida preparada", slug: "comida-preparada", icon: "🍲" },
];

export const businesses: Business[] = [
  {
    slug: "pollo-fresco-la-sierpe",
    name: "Pollo Fresco La Sierpe",
    emoji: "🐔",
    description: "Pollo entero y por piezas, criado en la zona. Pedidos por WhatsApp.",
    address: "Calle Principal 123, La Sierpe",
    city: "La Sierpe",
    whatsapp: "+53 50000000",
    openingHours: "Lun–Sáb 8:00–18:00",
    categorySlugs: ["pollos-y-carnes"],
    products: [
      { id: "p1", name: "Pollo entero", emoji: "🍗", description: "Aproximadamente 2 kg, limpio y listo para cocinar.", isAvailable: true, categorySlug: "pollos-y-carnes" },
      { id: "p2", name: "Pechuga de pollo", emoji: "🍗", description: "Por piezas, bandeja de aprox. 1 kg.", isAvailable: true, categorySlug: "pollos-y-carnes" },
      { id: "p3", name: "Muslos de pollo", emoji: "🍗", isAvailable: false, categorySlug: "pollos-y-carnes" },
    ],
  },
  {
    slug: "carniceria-el-centro",
    name: "Carnicería El Centro",
    emoji: "🥩",
    description: "Carnes frescas y pollo por encargo para familias y merenderos.",
    address: "Frente al parque central, La Sierpe",
    city: "La Sierpe",
    whatsapp: "+53 51000000",
    openingHours: "Todos los días 7:00–19:00",
    categorySlugs: ["pollos-y-carnes", "abarrotes"],
    products: [
      { id: "p4", name: "Pollo entero (encargo)", emoji: "🐔", description: "Se encarga hoy y se recoge mañana.", isAvailable: true, categorySlug: "pollos-y-carnes" },
      { id: "p5", name: "Carne de cerdo", emoji: "🥩", isAvailable: true, categorySlug: "pollos-y-carnes" },
    ],
  },
  {
    slug: "verduras-dona-maria",
    name: "Verduras Doña María",
    emoji: "🥬",
    description: "Verduras y frutas de temporada, del campo a la mesa.",
    address: "Mercado municipal, puesto 4, La Sierpe",
    city: "La Sierpe",
    whatsapp: "+53 52000000",
    openingHours: "Lun–Dom 7:00–14:00",
    categorySlugs: ["verduras-y-frutas"],
    products: [
      { id: "p6", name: "Plátanos", emoji: "🍌", isAvailable: true, categorySlug: "verduras-y-frutas" },
      { id: "p7", name: "Yuca", emoji: "🥕", isAvailable: true, categorySlug: "verduras-y-frutas" },
      { id: "p8", name: "Tomate", emoji: "🍅", isAvailable: true, categorySlug: "verduras-y-frutas" },
    ],
  },
  {
    slug: "panaderia-la-espiga",
    name: "Panadería La Espiga",
    emoji: "🍞",
    description: "Pan diario, dulces y encargos para meriendas.",
    address: "Calle del Comercio 45, La Sierpe",
    city: "La Sierpe",
    whatsapp: "+53 53000000",
    openingHours: "Lun–Sáb 6:00–17:00",
    categorySlugs: ["panaderia", "lacteos-y-huevos"],
    products: [
      { id: "p9", name: "Pan diario", emoji: "🍞", isAvailable: true, categorySlug: "panaderia" },
      { id: "p10", name: "Huevos (docena)", emoji: "🥚", isAvailable: true, categorySlug: "lacteos-y-huevos" },
    ],
  },
];

export function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

export function searchAll(query: string) {
  const q = normalize(query);
  if (!q) return [];
  const results: { business: Business; product?: Product }[] = [];
  for (const business of businesses) {
    for (const product of business.products) {
      const haystack = normalize(
        `${product.name} ${product.description ?? ""} ${business.name}`
      );
      if (haystack.includes(q)) results.push({ business, product });
    }
    // El negocio también aparece si su nombre coincide y no salió ningún producto.
    const already = results.some((r) => r.business.slug === business.slug);
    if (!already && normalize(business.name).includes(q)) {
      results.push({ business });
    }
  }
  return results;
}

export function businessBySlug(slug: string): Business | undefined {
  return businesses.find((b) => b.slug === slug);
}

export function categoryName(slug: string): string {
  return categories.find((c) => c.slug === slug)?.name ?? slug;
}
