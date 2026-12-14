import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const categories = [
  { name: "Pollos y carnes", slug: "pollos-y-carnes", icon: "🍗" },
  { name: "Verduras y frutas", slug: "verduras-y-frutas", icon: "🥬" },
  { name: "Panadería", slug: "panaderia", icon: "🍞" },
  { name: "Lácteos y huevos", slug: "lacteos-y-huevos", icon: "🥚" },
  { name: "Abarrotes", slug: "abarrotes", icon: "🛒" },
  { name: "Comida preparada", slug: "comida-preparada", icon: "🍲" },
];

async function main() {
  for (const c of categories) {
    await prisma.category.upsert({
      where: { slug: c.slug },
      update: c,
      create: c,
    });
  }
  console.log(`Seed listo: ${categories.length} categorías.`);
  console.log("Nota Fase 1: los negocios demo viven en src/lib/demo-data.ts;");
  console.log("se crearán aquí cuando conectemos la cuenta de negocio (Fase 2/3).");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
