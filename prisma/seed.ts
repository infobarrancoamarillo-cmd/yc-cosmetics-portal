import "dotenv/config";
import { PrismaClient } from "../app/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

// Fotos temporales verificadas de Unsplash (bottle minimal / skincare neutral).
const IMG = (id: string) =>
  `https://images.unsplash.com/${id}?w=1000&q=80&auto=format&fit=crop`;

const fotos = [
  "photo-1556228578-8c89e6adf883",
  "photo-1571781926291-c477ebfd024b",
  "photo-1608248543803-ba4f8c70ae0b",
  "photo-1620916566398-39f1143ab7be",
  "photo-1631730359585-38a4935cbec4",
  "photo-1598452963314-b09f397a5c48",
  "photo-1596462502278-27bfdc403348",
  "photo-1610705267928-1b9f2fa7f1c5",
  "photo-1585232351009-aa87416fca90",
  "photo-1567721913486-6585f069b332",
  "photo-1522338242992-e1a54906a8da",
  "photo-1590439471364-192aa70c0b53",
  "photo-1512496015851-a90fb38ba796",
  "photo-1608571423902-eed4a5ad8108",
  "photo-1526947425960-945c6e72858f",
  "photo-1594035910387-fea47794261f",
  "photo-1601049541289-9b1b7bbbfe19",
].map(IMG);

let f = 0;
const foto = () => fotos[f++ % fotos.length];

type P = { nombre: string; categoria: string; precioBase: number };

const productos: P[] = [
  // Coloración
  { nombre: "Majirel 5.0 — Castaño Claro Profundo", categoria: "Coloración", precioBase: 14.5 },
  { nombre: "Majirel 6.34 — Rubio Oscuro Dorado Cobrizo", categoria: "Coloración", precioBase: 14.5 },
  { nombre: "Majirel High Lift — Rubio Cenizo", categoria: "Coloración", precioBase: 16.0 },
  { nombre: "INOA 7.1 — Rubio Ceniza (sin amoníaco)", categoria: "Coloración", precioBase: 19.9 },
  { nombre: "INOA 6.0 — Rubio Oscuro Profundo", categoria: "Coloración", precioBase: 19.9 },
  { nombre: "Dia Light 9.13 — Tono sobre Tono", categoria: "Coloración", precioBase: 15.2 },
  { nombre: "Dia Richesse 6.23 — Rubio Oscuro Irisado Dorado", categoria: "Coloración", precioBase: 15.2 },
  { nombre: "Oxidante Majirel 20 vol. — 750 ml", categoria: "Coloración", precioBase: 8.5 },
  { nombre: "Blond Studio Multi-Techniques 9 — Polvo Decolorante", categoria: "Coloración", precioBase: 22.0 },
  { nombre: "Blond Studio Platinum Plus — Decoloración Extrema", categoria: "Coloración", precioBase: 24.0 },

  // Tratamiento
  { nombre: "Serie Expert Absolut Repair — Mascarilla 250 ml", categoria: "Tratamiento", precioBase: 21.0 },
  { nombre: "Serie Expert Absolut Repair Molecular — Sérum Concentrado", categoria: "Tratamiento", precioBase: 34.0 },
  { nombre: "Serie Expert Metal Detox — Mascarilla Anti-Metálica", categoria: "Tratamiento", precioBase: 22.5 },
  { nombre: "Serie Expert Vitamino Color — Mascarilla Protectora", categoria: "Tratamiento", precioBase: 20.0 },
  { nombre: "Serie Expert Pro Longer — Mascarilla Renovadora de Puntas", categoria: "Tratamiento", precioBase: 20.0 },
  { nombre: "Serie Expert Nutrifier — Mascarilla Nutritiva", categoria: "Tratamiento", precioBase: 19.0 },
  { nombre: "Powermix — Reforzador Instantáneo Absolut Repair", categoria: "Tratamiento", precioBase: 12.0 },
  { nombre: "Serie Expert Scalp Advanced — Sérum Anticaída", categoria: "Tratamiento", precioBase: 26.0 },
  { nombre: "Steampod — Sérum Protector del Calor", categoria: "Tratamiento", precioBase: 18.5 },

  // Shampoo profesional
  { nombre: "Serie Expert Absolut Repair — Shampoo 300 ml", categoria: "Shampoo profesional", precioBase: 16.5 },
  { nombre: "Serie Expert Vitamino Color — Shampoo 300 ml", categoria: "Shampoo profesional", precioBase: 16.5 },
  { nombre: "Serie Expert Metal Detox — Shampoo Purificante 300 ml", categoria: "Shampoo profesional", precioBase: 17.5 },
  { nombre: "Serie Expert Scalp Advanced — Shampoo Dermo-Purificante", categoria: "Shampoo profesional", precioBase: 17.0 },
  { nombre: "Serie Expert Pro Longer — Shampoo Renovador", categoria: "Shampoo profesional", precioBase: 16.5 },
  { nombre: "Serie Nature — Bain Delicate Color", categoria: "Shampoo profesional", precioBase: 18.0 },
];

async function main() {
  // Idempotente: si ya hay catálogo, no re-sembramos (seguro en cada build/deploy).
  const yaHay = await prisma.producto.count();
  if (yaHay > 0) {
    console.log(`✓ La base ya tiene ${yaHay} productos. Seed omitido.`);
    return;
  }

  console.log("→ Sembrando productos…");
  const creados = [];
  for (const p of productos) {
    creados.push(
      await prisma.producto.create({
        data: {
          nombre: p.nombre,
          categoria: p.categoria,
          precioBase: p.precioBase,
          fotoUrl: foto(),
          marca: "L'Oréal Professionnel",
        },
      })
    );
  }
  console.log(`  ${creados.length} productos creados.`);

  // Habituales de Joel Studio: mezcla típica de reposición de un salón.
  const habitualesJoel = creados
    .filter((p) =>
      [
        "Majirel 5.0 — Castaño Claro Profundo",
        "INOA 7.1 — Rubio Ceniza (sin amoníaco)",
        "Oxidante Majirel 20 vol. — 750 ml",
        "Serie Expert Absolut Repair — Shampoo 300 ml",
        "Serie Expert Absolut Repair — Mascarilla 250 ml",
        "Blond Studio Multi-Techniques 9 — Polvo Decolorante",
      ].includes(p.nombre)
    )
    .map((p) => ({ id: p.id }));

  console.log("→ Sembrando clientes…");
  await prisma.cliente.create({
    data: {
      nombre: "Peluquería Joel Studio",
      codigoAcceso: "JOEL01",
      contrasena: "1234",
      productosHabituales: { connect: habitualesJoel },
    },
  });
  await prisma.cliente.create({
    data: { nombre: "Salón Belleza Aurora", codigoAcceso: "AURORA", contrasena: "1234" },
  });
  await prisma.cliente.create({
    data: { nombre: "Estudio Capilar Mónica", codigoAcceso: "MONICA", contrasena: "1234" },
  });
  await prisma.cliente.create({
    data: { nombre: "Barbería & Salón Rossi", codigoAcceso: "ROSSI", contrasena: "1234" },
  });
  await prisma.cliente.create({
    data: { nombre: "Espacio Nara Hair", codigoAcceso: "NARA", contrasena: "1234" },
  });

  console.log("✓ Seed completo. Cliente demo: JOEL01 / 1234 (con habituales).");
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
