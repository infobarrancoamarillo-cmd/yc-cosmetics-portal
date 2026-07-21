import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getClienteActual } from "@/lib/session";
import { detalleCarrito, contarCarrito } from "@/lib/carrito";
import { precio } from "@/lib/format";
import Encabezado from "@/app/components/Encabezado";
import ControlCantidad from "@/app/components/ControlCantidad";
import BotonConfirmar from "@/app/components/BotonConfirmar";

export default async function CarritoPage() {
  const cliente = await getClienteActual();
  if (!cliente) redirect("/login");

  const [{ lineas, total }, conteo] = await Promise.all([
    detalleCarrito(),
    contarCarrito(),
  ]);

  return (
    <>
      <Encabezado nombreCliente={cliente.nombre} conteoCarrito={conteo} />

      <main className="mx-auto max-w-4xl w-full px-6 sm:px-8 pb-28">
        <section className="pt-16">
          <h1 className="font-serif text-4xl">Tu pedido</h1>
          <p className="mt-3 text-sm text-apagado">
            Revisa las cantidades antes de confirmar. Tu asesor recibirá el
            pedido para su gestión.
          </p>
        </section>

        {lineas.length === 0 ? (
          <div className="mt-16 border-t border-linea pt-16 text-center">
            <p className="font-serif text-2xl text-tinta">
              Aún no has agregado productos.
            </p>
            <Link
              href="/catalogo"
              className="inline-block mt-6 text-sm uppercase tracking-[0.15em] text-acento hover:text-acento-hover transition-colors"
            >
              Ir al catálogo →
            </Link>
          </div>
        ) : (
          <>
            <ul className="mt-12 border-t border-linea">
              {lineas.map(({ producto, cantidad, subtotal }) => (
                <li
                  key={producto.id}
                  className="flex items-center gap-4 sm:gap-6 py-6 border-b border-linea"
                >
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden bg-superficie">
                    <Image
                      src={producto.fotoUrl}
                      alt={producto.nombre}
                      fill
                      sizes="80px"
                      className="object-cover"
                    />
                  </div>

                  <div className="min-w-0 grow">
                    <p className="font-serif text-lg leading-snug">
                      {producto.nombre}
                    </p>
                    <p className="text-xs text-apagado mt-1">
                      {producto.categoria} · {precio(producto.precioBase)} c/u
                    </p>
                    <div className="mt-3">
                      <ControlCantidad
                        productoId={producto.id}
                        cantidad={cantidad}
                      />
                    </div>
                  </div>

                  <p className="shrink-0 text-sm tabular-nums text-tinta w-20 text-right">
                    {precio(subtotal)}
                  </p>
                </li>
              ))}
            </ul>

            {/* Total + confirmar */}
            <div className="mt-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-8">
              <Link
                href="/catalogo"
                className="text-sm text-apagado hover:text-tinta transition-colors"
              >
                ← Seguir agregando
              </Link>

              <div className="sm:w-80">
                <div className="flex items-baseline justify-between border-t border-tinta pt-4">
                  <span className="text-xs uppercase tracking-[0.15em] text-apagado">
                    Total estimado
                  </span>
                  <span className="font-serif text-3xl tabular-nums">
                    {precio(total)}
                  </span>
                </div>
                <div className="mt-6">
                  <BotonConfirmar />
                </div>
              </div>
            </div>
          </>
        )}
      </main>
    </>
  );
}
