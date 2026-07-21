import "server-only";
import { cookies } from "next/headers";
import { prisma } from "./prisma";

const COOKIE = "yc_cliente";

/** Devuelve el cliente autenticado (o null) leyendo la cookie de sesión. */
export async function getClienteActual() {
  const store = await cookies();
  const id = store.get(COOKIE)?.value;
  if (!id) return null;
  const clienteId = Number(id);
  if (!Number.isInteger(clienteId)) return null;
  return prisma.cliente.findUnique({ where: { id: clienteId } });
}

export async function iniciarSesion(clienteId: number) {
  const store = await cookies();
  store.set(COOKIE, String(clienteId), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}

export async function cerrarSesion() {
  const store = await cookies();
  store.delete(COOKIE);
}
