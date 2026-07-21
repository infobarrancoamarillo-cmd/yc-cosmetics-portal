"use client";

import { useTransition } from "react";
import { fijarCantidad } from "@/lib/actions";

export default function ControlCantidad({
  productoId,
  cantidad,
}: {
  productoId: number;
  cantidad: number;
}) {
  const [pending, startTransition] = useTransition();

  const set = (n: number) =>
    startTransition(() => fijarCantidad(productoId, n));

  return (
    <div
      className={`inline-flex items-center border border-linea ${
        pending ? "opacity-50" : ""
      }`}
    >
      <button
        aria-label="Disminuir"
        onClick={() => set(cantidad - 1)}
        disabled={pending}
        className="w-9 h-9 text-lg leading-none text-tinta-suave hover:bg-crema-alt transition-colors"
      >
        −
      </button>
      <span className="w-10 text-center text-sm tabular-nums">{cantidad}</span>
      <button
        aria-label="Aumentar"
        onClick={() => set(cantidad + 1)}
        disabled={pending}
        className="w-9 h-9 text-lg leading-none text-tinta-suave hover:bg-crema-alt transition-colors"
      >
        +
      </button>
    </div>
  );
}
