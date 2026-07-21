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

1. **Base de datos** — en el panel de Vercel: *Storage → Create Database → Neon*
   (o crea la base en neon.tech). Vercel añade `DATABASE_URL` al proyecto.
2. **Repositorio** — sube esta carpeta a un repo de GitHub e impórtalo en Vercel
   (*Add New → Project*). Framework detectado: Next.js.
3. **Variables** — confirma que `DATABASE_URL` existe en *Settings → Environment
   Variables* (usa la cadena **-pooler** de Neon).
4. **Build** — automático: `prisma migrate deploy && next build` (definido en
   `package.json`) aplica las migraciones en cada despliegue.
5. **Datos iniciales (una sola vez)** — el catálogo necesita sembrarse. Desde tu
   máquina, con el `.env` apuntando a la base de Neon:
   ```bash
   npm run db:seed
   ```
   > `db:seed` **borra y recrea** los datos de muestra; no lo ejecutes sobre una
   > base con pedidos reales que quieras conservar.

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
