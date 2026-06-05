import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Tipo de cambio de referencia (ARS/USD). Editable desde el panel /admin.
const FX = 1180;

const products = [
  {
    slug: "arroz-jazmin",
    name: "Arroz jazmín (grano largo aromático)",
    category: "Granos",
    unit: "kg",
    ncm: "1006.30.21",
    description:
      "Arroz blanco aromático tipo jazmín, importado principalmente desde Tailandia. Caso testigo de la brecha por falta de competencia importadora.",
    fobUsd: 0.95,
    freightInsuranceUsd: 0.18,
    arancelPct: 10,
    tasaEstadisticaPct: 3,
    ivaPct: 21,
    fxArs: FX,
    localPriceArs: 4200,
    localSource: "Relevamiento de góndola (super, mayo 2026)",
    fobSource: "World Bank Pink Sheet / Comtrade (referencia)",
    regulations: [
      { title: "Registro de importador de alimentos", organism: "SENASA", detail: "Inscripción en el registro y certificado fitosanitario del país de origen.", url: "https://www.argentina.gob.ar/senasa" },
      { title: "Autorización de producto alimenticio", organism: "ANMAT/INAL", detail: "RNPA / RNE según corresponda para comercialización interna.", url: "https://www.argentina.gob.ar/anmat" },
    ],
  },
  {
    slug: "lentejas",
    name: "Lentejas secas",
    category: "Legumbres",
    unit: "kg",
    ncm: "0713.40.90",
    description: "Lenteja seca a granel / fraccionada. Importación frecuente desde Canadá y EE.UU.",
    fobUsd: 0.80,
    freightInsuranceUsd: 0.15,
    arancelPct: 8,
    tasaEstadisticaPct: 3,
    ivaPct: 21,
    fxArs: FX,
    localPriceArs: 3100,
    localSource: "Relevamiento de góndola (mayo 2026)",
    fobSource: "Comtrade (referencia)",
    regulations: [
      { title: "Certificado fitosanitario", organism: "SENASA", detail: "Requisito fitosanitario de importación según país de origen.", url: "https://www.argentina.gob.ar/senasa" },
    ],
  },
  {
    slug: "garbanzos",
    name: "Garbanzos secos",
    category: "Legumbres",
    unit: "kg",
    ncm: "0713.20.90",
    description: "Garbanzo seco. Argentina es productor pero la góndola muestra fuerte sobreprecio en fraccionado.",
    fobUsd: 1.10,
    freightInsuranceUsd: 0.16,
    arancelPct: 8,
    tasaEstadisticaPct: 3,
    ivaPct: 21,
    fxArs: FX,
    localPriceArs: 3800,
    localSource: "Relevamiento de góndola (mayo 2026)",
    fobSource: "Comtrade (referencia)",
    regulations: [
      { title: "Certificado fitosanitario", organism: "SENASA", detail: "Requisito fitosanitario de importación según país de origen.", url: "https://www.argentina.gob.ar/senasa" },
    ],
  },
  {
    slug: "azucar-blanca",
    name: "Azúcar blanca refinada",
    category: "Azúcar",
    unit: "kg",
    ncm: "1701.99.00",
    description: "Azúcar refinada de caña. Sector protegido; referencia internacional muy por debajo del precio local.",
    fobUsd: 0.55,
    freightInsuranceUsd: 0.12,
    arancelPct: 20,
    tasaEstadisticaPct: 3,
    ivaPct: 21,
    fxArs: FX,
    localPriceArs: 1600,
    localSource: "Relevamiento de góndola (mayo 2026)",
    fobSource: "World Bank Pink Sheet (referencia)",
    regulations: [
      { title: "Régimen azucarero", organism: "Secretaría de Comercio", detail: "Sector con protección arancelaria específica.", url: "https://www.argentina.gob.ar/economia" },
    ],
  },
  {
    slug: "cafe-grano",
    name: "Café en grano (tostado)",
    category: "Café",
    unit: "kg",
    ncm: "0901.21.00",
    description: "Café tostado en grano. Argentina no produce; 100% importado, ideal para mostrar la brecha de costos.",
    fobUsd: 5.20,
    freightInsuranceUsd: 0.60,
    arancelPct: 12,
    tasaEstadisticaPct: 3,
    ivaPct: 21,
    fxArs: FX,
    localPriceArs: 18000,
    localSource: "Relevamiento de góndola (mayo 2026)",
    fobSource: "World Bank Pink Sheet (referencia)",
    regulations: [
      { title: "Autorización de producto alimenticio", organism: "ANMAT/INAL", detail: "RNPA para comercialización interna.", url: "https://www.argentina.gob.ar/anmat" },
    ],
  },
  {
    slug: "porotos-negros",
    name: "Porotos negros secos",
    category: "Legumbres",
    unit: "kg",
    ncm: "0713.33.99",
    description: "Poroto negro seco. Producción nacional con fuerte sobreprecio en fraccionado de góndola.",
    fobUsd: 0.90,
    freightInsuranceUsd: 0.14,
    arancelPct: 8,
    tasaEstadisticaPct: 3,
    ivaPct: 21,
    fxArs: FX,
    localPriceArs: 3000,
    localSource: "Relevamiento de góndola (mayo 2026)",
    fobSource: "Comtrade (referencia)",
    regulations: [
      { title: "Certificado fitosanitario", organism: "SENASA", detail: "Requisito fitosanitario de importación según país de origen.", url: "https://www.argentina.gob.ar/senasa" },
    ],
  },
];

async function main() {
  for (const p of products) {
    const { regulations, ...data } = p;
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: { ...data, regulations: { deleteMany: {}, create: regulations } },
      create: { ...data, regulations: { create: regulations } },
    });
    console.log("seeded", p.slug);
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
