import Link from "next/link";
import { logoutAction } from "@/lib/actions";

export default function Encabezado({
  nombreCliente,
  conteoCarrito,
}: {
  nombreCliente: string;
  conteoCarrito: number;
}) {
  return (
    <header className="sticky top-0 z-30 bg-crema/85 backdrop-blur-md border-b border-linea">
      <div className="mx-auto max-w-6xl px-6 sm:px-8 h-16 flex items-center justify-between">
        <Link href="/catalogo" className="font-serif text-xl tracking-tight">
          YC Cosmetics
        </Link>

        <div className="flex items-center gap-6">
          <span className="hidden sm:block text-xs uppercase tracking-[0.15em] text-apagado">
            {nombreCliente}
          </span>

          <Link
            href="/carrito"
            className="relative text-sm text-tinta-suave hover:text-acento transition-colors"
          >
            Pedido
            {conteoCarrito > 0 && (
              <span className="ml-2 inline-flex items-center justify-center min-w-5 h-5 px-1.5 text-xs bg-acento text-crema rounded-full align-middle">
                {conteoCarrito}
              </span>
            )}
          </Link>

          <form action={logoutAction}>
            <button
              type="submit"
              className="text-sm text-apagado hover:text-tinta transition-colors"
            >
              Salir
            </button>
          </form>
        </div>
      </div>
    </header>
  );
}
