# ShopCart

Carrito de compras de comercio electrónico full-stack construido con una arquitectura moderna de monorepo.

## Stack Tecnológico

| Capa | Tecnología | Notas |
|------|-----------|-------|
| Frontend | Vite 6 + React 19 + TypeScript 5.7 | Modo estricto, alias de rutas `@/` |
| Estado | Zustand (cliente) + TanStack Query (servidor) | Carrito persistido en localStorage |
| Estilos | Tailwind CSS v4 | Configuración CSS-first via `@theme` |
| API Backend | Fastify 5 + TypeScript | Validación integrada de esquemas |
| Panel Admin | Laravel 11 + Blade | CRUD para todas las entidades |
| ORM | Drizzle (API) + Eloquent (Admin) | Base de datos PostgreSQL compartida |
| Base de datos | PostgreSQL 16 | Relacional, maneja variantes/precios |
| Validación | Zod (API) + Reglas Laravel (Admin) | Esquemas compartidos cuando sea posible |
| Monorepo | Turborepo v2 + pnpm | Usa la clave `tasks` (no `pipeline`) |

## Inicio Rápido

### Prerrequisitos

- Docker y Docker Compose
- Node.js 22+ (para desarrollo local)
- pnpm 9+

### Con Docker (recomendado)

```bash
# Clonar e iniciar todos los servicios
docker compose up -d

# Ver logs
docker compose logs -f
```

### Desarrollo Local

```bash
# Instalar dependencias
pnpm install

# Iniciar todas las apps en modo desarrollo
turbo dev
```

## Servicios

| Servicio | URL | Descripción |
|----------|-----|-------------|
| Web | http://localhost:5173 | Tienda para el consumidor |
| API | http://localhost:3000 | Backend REST API |
| Admin | http://localhost:8000 | Panel de administración (Laravel) |
| PostgreSQL | localhost:5432 | Base de datos |

### Credenciales del Admin

- **Email:** `admin@shopcart.local`
- **Contraseña:** `password`

## Estructura del Proyecto

```
/
├── apps/
│   ├── web/              # Frontend React
│   │   └── src/
│   │       ├── app/        # Providers, rutas, layouts, estilos globales
│   │       ├── features/   # cart/, products/, categories/, brands/
│   │       ├── entities/   # Modelos de dominio, tipos de negocio
│   │       ├── shared/     # UI reutilizable, hooks, utilidades
│   │       ├── pages/      # Componentes a nivel de ruta
│   │       └── lib/        # Cliente HTTP, almacenamiento, logging
│   ├── api/              # Backend Fastify
│   │   └── src/
│   │       ├── modules/    # auth/, products/, categories/, brands/, cart/, orders/
│   │       ├── plugins/    # db, jwt, cors, swagger
│   │       ├── services/   # Lógica de negocio
│   │       └── lib/        # Utilidades
│   └── admin/            # Panel de administración Laravel
│       ├── app/
│       │   ├── Http/Controllers/  # Controladores CRUD
│       │   └── Models/            # Modelos Eloquent
│       ├── resources/views/       # Plantillas Blade
│       ├── database/migrations/   # Migraciones de base de datos
│       └── routes/                # Rutas web
├── packages/
│   ├── shared-types/     # Tipos TypeScript compartidos
│   └── validation/       # Esquemas Zod compartidos
├── docker-compose.yml
├── turbo.json
└── pnpm-workspace.yaml
```

## Endpoints de la API

```
GET    /api/products          # Listar (filtros, paginación)
GET    /api/products/:id      # Detalle
GET    /api/categories        # Listar
GET    /api/brands            # Listar
GET    /api/carrito           # Carrito del usuario
POST   /api/carrito           # Agregar item
PATCH  /api/carrito/:id       # Actualizar cantidad
DELETE /api/carrito/:id       # Eliminar item
DELETE /api/carrito           # Vaciar carrito
POST   /api/orders/checkout   # Carrito → pedido (transaccional)
```

## Esquema de la Base de Datos

```
brands          categories        products          orders           order_items
├── id (UUID)   ├── id (UUID)     ├── id (UUID)     ├── id (UUID)    ├── id (UUID)
├── name        ├── name          ├── name          ├── user_id      ├── order_id
├── slug        ├── slug          ├── slug          ├── status       ├── product_id
├── description ├── description   ├── description   ├── total        ├── quantity
├── logo        ├── image         ├── price         ├── shipping_addr├── price
└── timestamps  ├── parent_id     ├── compare_price └── timestamps
                └── timestamps    ├── sku
                                  ├── stock
                                  ├── images[]
                                  ├── brand_id
                                  ├── category_id
                                  ├── is_active
                                  └── timestamps
```

## Sistema de Diseño

- **Tipografía:** Space Grotesk (display) + DM Sans (cuerpo)
- **Acento:** Ember `#e85d04` (CTAs, estados activos, anillos de enfoque)
- **Paleta:** Ink `#111111`, Parchment `#fafaf8`, Paper `#ffffff`
- **Movimiento:** Se respeta `prefers-reduced-motion`, transiciones con propósito

## Decisiones de Arquitectura

- **Las rutas de la API** usan `zod.safeParse()` manual en lugar de `fastify-type-provider-zod` (conflictos de dependencias peer con Fastify 5 + Zod 3)
- **El tsconfig de la API** usa resolución de módulos `Bundler` para soportar alias de rutas `@/`
- **El Dockerfile del Admin** crea Laravel via `composer create-project` y luego superpone código personalizado
- **PostgreSQL compartido** — Drizzle (API) y Eloquent (Admin) coexisten en la misma base de datos
- **El store del carrito** usa selectores derivados (`useCartTotal`, `useCartCount`) en lugar de métodos getter para evitar re-renderizados
- **Auth del Admin** — Middleware personalizado `EnsureUserIsAuthenticated` con login basado en sesiones

## Comandos

```bash
# Instalar
pnpm install

# Desarrollo (ejecuta todas las apps)
turbo dev

# Compilar todo
turbo build

# Compilar una app
turbo build --filter=web
turbo build --filter=api

# Migraciones de base de datos (API)
pnpm --filter api drizzle-kit generate
pnpm --filter api drizzle-kit migrate

# Lint / typecheck
turbo lint
turbo typecheck
```

## Docker

```bash
# Iniciar todos los servicios
docker compose up -d

# Ver logs
docker compose logs -f

# Detener todos los servicios
docker compose down

# Detener y eliminar volúmenes (inicio limpio)
docker compose down -v

# Reconstruir después de cambios
docker compose build --no-cache
docker compose up -d

# Acceder a PostgreSQL
docker compose exec db psql -U postgres -d shopping_cart
```

## Variables de Entorno

### API (`apps/api`)

| Variable | Valor por defecto | Descripción |
|----------|-------------------|-------------|
| `DATABASE_URL` | `postgresql://postgres:postgres@db:5432/shopping_cart` | Conexión PostgreSQL |
| `PORT` | `3000` | Puerto del servidor |
| `HOST` | `0.0.0.0` | Host del servidor |
| `CORS_ORIGIN` | `http://localhost:5173` | Origen permitido por CORS |

### Admin (`apps/admin`)

| Variable | Valor por defecto | Descripción |
|----------|-------------------|-------------|
| `APP_ENV` | `local` | Entorno |
| `APP_DEBUG` | `true` | Modo depuración |
| `DB_HOST` | `db` | Host de la base de datos |
| `DB_PORT` | `5432` | Puerto de la base de datos |
| `DB_DATABASE` | `shopping_cart` | Nombre de la base de datos |
| `DB_USERNAME` | `postgres` | Usuario de la base de datos |
| `DB_PASSWORD` | `postgres` | Contraseña de la base de datos |
