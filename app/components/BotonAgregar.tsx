"use client";

import { useState, useTransition } from "react";
import { agregarAlCarrito } from "@/lib/actions";

export default function BotonAgregar({
  productoId,
  variante = "normal",
}: {
  productoId: number;
  variante?: "normal" | "habitual";
}) {
  const [pending, startTransition] = useTransition();
  const [hecho, setHecho] = useState(false);

  function onClick() {
    startTransition(async () => {
      await agregarAlCarrito(productoId);
      setHecho(true);
      setTimeout(() => setHecho(false), 1400);
    });
  }

  const etiqueta = hecho ? "Añadido ✓" : pending ? "Añadiendo…" : "Agregar";

  if (variante === "habitual") {
    return (
      <button
        onClick={onClick}
        disabled={pending}
        className="shrink-0 text-xs uppercase tracking-[0.12em] px-4 py-2 border border-tinta text-tinta hover:bg-tinta hover:text-crema transition-colors disabled:opacity-50"
      >
        {hecho ? "✓" : "+ Agregar"}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={pending}
      className="w-full text-xs uppercase tracking-[0.12em] py-3 border border-linea text-tinta-suave hover:border-tinta hover:text-tinta transition-colors disabled:opacity-50"
    >
      {etiqueta}
    </button>
  );
}
