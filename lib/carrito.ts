import "server-only";
import { cookies } from "next/headers";
import { prisma } from "./prisma";

const COOKIE = "yc_carrito";

// Carrito: mapa { [productoId]: cantidad } persistido como JSON en cookie.
export type CarritoMap = Record<string, number>;

export async function leerCarrito(): Promise<CarritoMap> {
  const store = await cookies();
  const raw = store.get(COOKIE)?.value;
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object") return parsed as CarritoMap;
  } catch {
    // cookie corrupta → carrito vacío
  }
  return {};
}

export async function guardarCarrito(carrito: CarritoMap) {
  const store = await cookies();
  const limpio: CarritoMap = {};
  for (const [id, cant] of Object.entries(carrito)) {
    if (cant > 0) limpio[id] = cant;
  }
  store.set(COOKIE, JSON.stringify(limpio), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function vaciarCarrito() {
  const store = await cookies();
  store.delete(COOKIE);
}

/** Cantidad total de unidades en el carrito. */
export async function contarCarrito(): Promise<number> {
  const c = await leerCarrito();
  return Object.values(c).reduce((a, b) => a + b, 0);
}

/** Carrito resuelto con datos de producto y subtotales. */
export async function detalleCarrito() {
  const carrito = await leerCarrito();
  const ids = Object.keys(carrito).map(Number);
  if (ids.length === 0) return { lineas: [], total: 0 };

  const productos = await prisma.producto.findMany({
    where: { id: { in: ids } },
  });

  const lineas = productos
    .map((p) => {
      const cantidad = carrito[String(p.id)] ?? 0;
      return { producto: p, cantidad, subtotal: cantidad * p.precioBase };
    })
    .filter((l) => l.cantidad > 0)
    .sort((a, b) => a.producto.nombre.localeCompare(b.producto.nombre));

  const total = lineas.reduce((a, l) => a + l.subtotal, 0);
  return { lineas, total };
}
