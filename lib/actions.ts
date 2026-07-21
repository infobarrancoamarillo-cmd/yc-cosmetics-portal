"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "./prisma";
import { iniciarSesion, cerrarSesion, getClienteActual } from "./session";
import {
  leerCarrito,
  guardarCarrito,
  detalleCarrito,
  vaciarCarrito,
} from "./carrito";

export async function loginAction(
  _prev: { error?: string } | undefined,
  formData: FormData
): Promise<{ error?: string }> {
  const codigo = String(formData.get("codigo") ?? "").trim().toUpperCase();
  const contrasena = String(formData.get("contrasena") ?? "");

  if (!codigo || !contrasena) {
    return { error: "Introduce tu código y contraseña." };
  }

  const cliente = await prisma.cliente.findUnique({
    where: { codigoAcceso: codigo },
  });

  if (!cliente || cliente.contrasena !== contrasena) {
    return { error: "Código o contraseña incorrectos." };
  }

  await iniciarSesion(cliente.id);
  redirect("/catalogo");
}

export async function logoutAction() {
  await cerrarSesion();
  await vaciarCarrito();
  redirect("/login");
}

export async function agregarAlCarrito(productoId: number) {
  const carrito = await leerCarrito();
  const key = String(productoId);
  carrito[key] = (carrito[key] ?? 0) + 1;
  await guardarCarrito(carrito);
  revalidatePath("/catalogo");
  revalidatePath("/carrito");
}

export async function fijarCantidad(productoId: number, cantidad: number) {
  const carrito = await leerCarrito();
  const key = String(productoId);
  if (cantidad <= 0) {
    delete carrito[key];
  } else {
    carrito[key] = Math.min(cantidad, 999);
  }
  await guardarCarrito(carrito);
  revalidatePath("/carrito");
  revalidatePath("/catalogo");
}

export async function confirmarPedido() {
  const cliente = await getClienteActual();
  if (!cliente) redirect("/login");

  const { lineas, total } = await detalleCarrito();
  if (lineas.length === 0) redirect("/carrito");

  const pedido = await prisma.pedido.create({
    data: {
      clienteId: cliente.id,
      estado: "confirmado",
      items: {
        create: lineas.map((l) => ({
          productoId: l.producto.id,
          cantidad: l.cantidad,
          precioMomento: l.producto.precioBase,
        })),
      },
    },
  });

  // Simulación de notificación al vendedor (aún no hay email real).
  console.log(
    `\n🔔 NUEVO PEDIDO #${pedido.id} — ${cliente.nombre}\n` +
      lineas
        .map(
          (l) =>
            `   · ${l.cantidad} × ${l.producto.nombre}  ($${l.subtotal.toFixed(2)})`
        )
        .join("\n") +
      `\n   TOTAL: $${total.toFixed(2)}\n`
  );

  await vaciarCarrito();
  redirect(`/pedido/${pedido.id}`);
}
