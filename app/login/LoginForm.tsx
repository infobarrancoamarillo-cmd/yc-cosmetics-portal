"use client";

import { useActionState } from "react";
import { loginAction } from "@/lib/actions";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(loginAction, {});

  return (
    <form action={formAction} className="mt-10 space-y-6">
      <div>
        <label
          htmlFor="codigo"
          className="block text-xs uppercase tracking-[0.15em] text-apagado mb-2"
        >
          Código de cliente
        </label>
        <input
          id="codigo"
          name="codigo"
          type="text"
          autoComplete="username"
          autoCapitalize="characters"
          className="w-full bg-transparent border-b border-linea py-2 text-lg outline-none focus:border-acento transition-colors placeholder:text-apagado/50"
          placeholder="JOEL01"
        />
      </div>

      <div>
        <label
          htmlFor="contrasena"
          className="block text-xs uppercase tracking-[0.15em] text-apagado mb-2"
        >
          Contraseña
        </label>
        <input
          id="contrasena"
          name="contrasena"
          type="password"
          autoComplete="current-password"
          className="w-full bg-transparent border-b border-linea py-2 text-lg outline-none focus:border-acento transition-colors"
          placeholder="••••"
        />
      </div>

      {state?.error && (
        <p className="text-sm text-acento">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full mt-4 bg-tinta text-crema py-3.5 text-sm uppercase tracking-[0.15em] hover:bg-acento transition-colors disabled:opacity-50"
      >
        {pending ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
