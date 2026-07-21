import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getClienteActual } from "@/lib/session";
import { precio } from "@/lib/format";
import Encabezado from "@/app/components/Encabezado";

export default async function ConfirmacionPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const cliente = await getClienteActual();
  if (!cliente) redirect("/login");

  const { id } = await params;
  const pedidoId = Number(id);
  if (!Number.isInteger(pedidoId)) notFound();

  const pedido = await prisma.pedido.findUnique({
    where: { id: pedidoId },
    include: { items: { include: { producto: true } } },
  });

  if (!pedido || pedido.clienteId !== cliente.id) notFound();

  const total = pedido.items.reduce(
    (a, i) => a + i.cantidad * i.precioMomento,
    0
  );
  const fecha = new Intl.DateTimeFormat("es-VE", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(pedido.fecha);

  return (
    <>
      <Encabezado nombreCliente={cliente.nombre} conteoCarrito={0} />

      <main className="mx-auto max-w-2xl w-full px-6 sm:px-8 pb-28">
        <section className="pt-20 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-acento text-acento text-xl">
            ✓
          </div>
          <h1 className="mt-8 font-serif text-4xl">Pedido confirmado</h1>
          <p className="mt-4 text-sm text-apagado leading-relaxed max-w-md mx-auto">
            Gracias, {cliente.nombre}. Hemos recibido tu pedido{" "}
            <span className="text-tinta">#{pedido.id}</span> y tu asesor ya fue
            notificado. Se pondrá en contacto para coordinar la entrega.
          </p>
        </section>

        <section className="mt-14 bg-superficie border border-linea">
          <div className="flex items-center justify-between px-6 py-4 border-b border-linea">
            <span className="text-xs uppercase tracking-[0.15em] text-apagado">
              Resumen · {fecha}
            </span>
            <span className="text-xs uppercase tracking-[0.15em] text-acento">
              {pedido.estado}
            </span>
          </div>

          <ul className="divide-y divide-linea">
            {pedido.items.map((item) => (
              <li
                key={item.id}
                className="flex items-baseline gap-4 px-6 py-4"
              >
                <span className="text-sm tabular-nums text-apagado w-8">
                  {item.cantidad}×
                </span>
                <span className="font-serif text-lg grow leading-snug">
                  {item.producto.nombre}
                </span>
                <span className="text-sm tabular-nums text-tinta-suave">
                  {precio(item.cantidad * item.precioMomento)}
                </span>
              </li>
            ))}
          </ul>

          <div className="flex items-baseline justify-between px-6 py-5 border-t border-tinta">
            <span className="text-xs uppercase tracking-[0.15em] text-apagado">
              Total
            </span>
            <span className="font-serif text-2xl tabular-nums">
              {precio(total)}
            </span>
          </div>
        </section>

        <div className="mt-12 text-center">
          <Link
            href="/catalogo"
            className="inline-block text-sm uppercase tracking-[0.15em] text-acento hover:text-acento-hover transition-colors"
          >
            Volver al catálogo
          </Link>
        </div>
      </main>
    </>
  );
}
