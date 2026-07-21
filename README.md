# Portal B2B — YC Cosmetics Group (Prototipo V0)

Portal de pedidos para salones aliados. Las peluquerías inician sesión, consultan
el catálogo de L'Oréal Professionnel, reordenan sus productos habituales en un
clic y confirman pedidos por sí mismas.

> Prototipo local para validar con 20-25 clientes piloto. **No** es producción:
> contraseñas en texto plano, SQLite local, sin conexión al ERP (T-Virtual).

## Stack

- **Next.js 16** (App Router, Server Actions) + **React 19**
- **Prisma 7** + **PostgreSQL** (driver adapter `pg`) — en producción con **Neon**
- **Tailwind CSS 4**
- Interfaz en español · dirección visual inspirada en **Aesop**
- Desplegado en **Vercel**

## Puesta en marcha (local)

Requiere Node 18+ y una base Postgres (la más simple: crea una gratis en
[neon.tech](https://neon.tech) y usa la misma para local y producción durante el
piloto).

```bash
npm install
cp .env.example .env         # pega tu DATABASE_URL de Neon en .env
npx prisma migrate deploy    # aplica el esquema
npm run db:seed              # ~25 productos + 5 clientes de prueba
npm run dev                  # http://localhost:3000
```

## Despliegue en Vercel

Todo es automático salvo dos pasos en el panel de Vercel:

1. **Importa el repo** — *Add New → Project* → selecciona este repositorio de
   GitHub. Framework detectado: Next.js.
2. **Añade la base de datos** — pestaña *Storage → Create Database → Neon*
   (Postgres) y conéctala al proyecto. Vercel inyecta `DATABASE_URL`
   automáticamente; el secreto nunca sale del panel.
3. **Deploy** — el build hace el resto por sí solo:
   `prisma migrate deploy && tsx prisma/seed.ts && next build`
   aplica el esquema y siembra el catálogo (~25 productos + 5 clientes).

El seed es **idempotente**: solo puebla si la base está vacía, así que redeploys
posteriores no tocan los datos ni los pedidos reales.

Entra con el cliente demo `JOEL01` / `1234`.

## Clientes de prueba

| Salón                    | Código   | Contraseña | Notas                  |
| ------------------------ | -------- | ---------- | ---------------------- |
| Peluquería Joel Studio   | `JOEL01` | `1234`     | Con productos habituales |
| Salón Belleza Aurora     | `AURORA` | `1234`     |                        |
| Estudio Capilar Mónica   | `MONICA` | `1234`     |                        |
| Barbería & Salón Rossi   | `ROSSI`  | `1234`     |                        |
| Espacio Nara Hair        | `NARA`   | `1234`     |                        |

## Pantallas

1. **/login** — código de cliente + contraseña (sesión por cookie httpOnly).
2. **/catalogo** — "Tus productos habituales" (reposición en 1 clic) + catálogo
   completo por categoría (Coloración · Tratamiento · Shampoo profesional).
3. **/carrito** — cantidades editables, total corriente, confirmar.
4. **/pedido/[id]** — resumen del pedido confirmado.

Al confirmar: se guarda el `Pedido` + `ItemPedido` en la base y se **simula** la
notificación al vendedor con un `console.log` (ver la terminal del `npm run dev`).

## Estructura

- `prisma/schema.prisma` — modelos `Cliente`, `Producto`, `Pedido`, `ItemPedido`.
- `prisma/seed.ts` — datos de muestra (fotos temporales de Unsplash).
- `lib/` — `prisma.ts` (cliente), `session.ts` (cookie de cliente),
  `carrito.ts` (carrito en cookie), `actions.ts` (Server Actions).
- `app/` — páginas + `components/` (Encabezado, ProductoCard, BotonAgregar,
  ControlCantidad, BotonConfirmar).

## Pendiente (iteraciones futuras)

Conectar con T-Virtual, pagos, historial de pedidos, perfil editable, email real
al vendedor, y reforzar seguridad (hash de contraseñas, rate-limiting).
