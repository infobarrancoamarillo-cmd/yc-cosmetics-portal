import Image from "next/image";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getClienteActual } from "@/lib/session";
import { contarCarrito } from "@/lib/carrito";
import { precio } from "@/lib/format";
import Encabezado from "@/app/components/Encabezado";
import ProductoCard from "@/app/components/ProductoCard";
import BotonAgregar from "@/app/components/BotonAgregar";

// Orden curado de categorías para la navegación.
const ORDEN_CATEGORIAS = ["Coloración", "Tratamiento", "Shampoo profesional"];

export default async function CatalogoPage() {
  const cliente = await getClienteActual();
  if (!cliente) redirect("/login");

  const [habituales, productos, conteo] = await Promise.all([
    prisma.cliente
      .findUnique({ where: { id: cliente.id } })
      .productosHabituales({ orderBy: { nombre: "asc" } }),
    prisma.producto.findMany({ orderBy: { nombre: "asc" } }),
    contarCarrito(),
  ]);

  const porCategoria = ORDEN_CATEGORIAS.map((cat) => ({
    categoria: cat,
    items: productos.filter((p) => p.categoria === cat),
  })).filter((g) => g.items.length > 0);

  const primerNombre = cliente.nombre.replace(/^(Peluquería|Salón|Estudio Capilar|Barbería & Salón|Espacio)\s+/i, "");

  return (
    <>
      <Encabezado nombreCliente={cliente.nombre} conteoCarrito={conteo} />

      <main className="mx-auto max-w-6xl w-full px-6 sm:px-8 pb-28">
        {/* Bienvenida */}
        <section className="pt-16 pb-4">
          <p className="text-xs uppercase tracking-[0.2em] text-apagado">
            L&apos;Oréal Professionnel
          </p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl leading-tight max-w-2xl">
            Buenas, {primerNombre}.
          </h1>
          <p className="mt-4 text-sm text-apagado max-w-md leading-relaxed">
            Tu catálogo profesional, listo para reponer. Empieza por lo de
            siempre o explora la selección completa.
          </p>
        </section>

        {/* Productos habituales */}
        {habituales && habituales.length > 0 && (
          <section className="mt-12 border-t border-linea pt-10">
            <div className="flex items-baseline justify-between">
              <h2 className="font-serif text-2xl">Tus productos habituales</h2>
              <span className="text-xs uppercase tracking-[0.15em] text-apagado">
                Reposición en un clic
              </span>
            </div>

            <ul className="mt-6 divide-y divide-linea border-y border-linea">
              {habituales.map((p) => (
                <li
                  key={p.id}
                  className="flex items-center gap-4 sm:gap-6 py-4"
                >
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden bg-superficie">
                    <Image
                      src={p.fotoUrl}
                      alt={p.nombre}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 grow">
                    <p className="font-serif text-lg leading-snug truncate">
                      {p.nombre}
                    </p>
                    <p className="text-xs text-apagado mt-0.5">
                      {p.categoria} · {precio(p.precioBase)}
                    </p>
                  </div>
                  <BotonAgregar productoId={p.id} variante="habitual" />
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Catálogo completo por categoría */}
        {porCategoria.map((grupo) => (
          <section
            key={grupo.categoria}
            id={grupo.categoria}
            className="mt-20 scroll-mt-24"
          >
            <div className="flex items-baseline justify-between border-b border-linea pb-4">
              <h2 className="font-serif text-2xl">{grupo.categoria}</h2>
              <span className="text-xs text-apagado">
                {grupo.items.length} productos
              </span>
            </div>

            <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
              {grupo.items.map((p) => (
                <ProductoCard key={p.id} producto={p} />
              ))}
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
