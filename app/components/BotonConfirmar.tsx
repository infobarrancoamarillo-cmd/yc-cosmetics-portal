"use client";

import { useFormStatus } from "react-dom";
import { confirmarPedido } from "@/lib/actions";

function Boton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full bg-tinta text-crema py-4 text-sm uppercase tracking-[0.15em] hover:bg-acento transition-colors disabled:opacity-50"
    >
      {pending ? "Confirmando…" : "Confirmar pedido"}
    </button>
  );
}

export default function BotonConfirmar() {
  return (
    <form action={confirmarPedido}>
      <Boton />
    </form>
  );
}
