<div align="center">

# 🛒 ShopCart

### Carrito de compras full-stack con arquitectura moderna de monorepo

[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[![Fastify](https://img.shields.io/badge/Fastify-5-000000?style=for-the-badge&logo=fastify&logoColor=white)](https://www.fastify.io)
[![Laravel](https://img.shields.io/badge/Laravel-11-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle_ORM-0.45-C5F74F?style=for-the-badge&logo=drizzle&logoColor=black)](https://orm.drizzle.team)

[![Zustand](https://img.shields.io/badge/Zustand-5-443E38?style=for-the-badge&logo=zustand&logoColor=white)](https://zustand-demo.pmnd.rs)
[![TanStack Query](https://img.shields.io/badge/TanStack_Query-5-FF4F5E?style=for-the-badge&logo=tanstackquery&logoColor=white)](https://tanstack.com/query)
[![Turborepo](https://img.shields.io/badge/Turborepo-v2-FF1E56?style=for-the-badge&logo=turborepo&logoColor=white)](https://turbo.build/repo)

<br>

**[Documentación](docs/DOCUMENTACION-PROYECTO.md)** · **[API](http://localhost:3000)** · **[Admin](http://localhost:8000)**

</div>

---

## 📸 Preview

### 🛍️ Tienda Web

<div align="center">

![Desktop Preview](docs/screenshots/home-desktop.png)

</div>

### 🔧 Panel de Administración

<div align="center">

![Login](docs/screenshots/admin-login.png)

![Dashboard](docs/screenshots/admin-dashboard.png)

![Productos](docs/screenshots/admin-products.png)

![Órdenes](docs/screenshots/admin-orders.png)

</div>

---

## 🚀 Inicio Rápido

### Prerrequisitos

- **Docker** y Docker Compose
- **Node.js** 22+ (para desarrollo local)
- **pnpm** 9+

### Con Docker (recomendado)

```bash
# Clonar e iniciar todos los servicios
git clone https://github.com/tu-usuario/shopping-cart.git
cd shopping-cart
docker compose up -d
```

### Desarrollo Local

```bash
# Instalar dependencias
pnpm install

# Iniciar todas las apps en modo desarrollo
pnpm dev
```

---

## 🌐 Servicios

| Servicio | URL | Descripción |
|----------|-----|-------------|
| 🖥️ **Web** | `http://localhost:5173` | Tienda para el consumidor |
| ⚡ **API** | `http://localhost:3000` | Backend REST API |
| 🔧 **Admin** | `http://localhost:8000` | Panel de administración |
| 🐘 **PostgreSQL** | `localhost:5432` | Base de datos |

### 🔐 Credenciales del Admin

| Campo | Valor |
|-------|-------|
| Email | `admin@shopcart.local` |
| Contraseña | `password` |

---

## 🏗️ Stack Tecnológico

| Capa | Tecnología | Notas |
|------|-----------|-------|
| **Frontend** | Vite 6 + React 19 + TypeScript 5.7 | Modo estricto, alias `@/` |
| **Estado** | Zustand + TanStack Query | Cliente + servidor |
| **Estilos** | Tailwind CSS v4 | Configuración CSS-first |
| **API** | Fastify 5 + TypeScript | Validación integrada |
| **Admin** | Laravel 11 + Blade | CRUD completo |
| **ORM** | Drizzle + Eloquent | PostgreSQL compartida |
| **Monorepo** | Turborepo v2 + pnpm | Tasks, no pipeline |

---

## 📁 Estructura del Proyecto

```
/
├── apps/
│   ├── web/              # Frontend React
│   │   └── src/
│   │       ├── app/        # Providers, rutas, layouts
│   │       ├── features/   # cart/, products/, categories/, brands/
│   │       ├── entities/   # Modelos de dominio
│   │       ├── shared/     # UI reutilizable, hooks
│   │       ├── pages/      # Componentes de ruta
│   │       └── lib/        # Cliente HTTP, utilidades
│   ├── api/              # Backend Fastify
│   │   └── src/
│   │       ├── modules/    # auth/, products/, categories/, brands/, cart/, orders/
│   │       ├── plugins/    # db, jwt, cors, swagger
│   │       ├── services/   # Lógica de negocio
│   │       └── lib/        # Utilidades
│   └── admin/            # Panel Laravel
│       ├── app/
│       │   ├── Http/Controllers/
│       │   └── Models/
│       ├── resources/views/
│       └── routes/
├── packages/
│   ├── shared-types/     # Tipos compartidos
│   └── validation/       # Esquemas Zod
├── docs/
│   ├── screenshots/      # Capturas de la app
│   └── diagrams/         # Diagramas Mermaid
└── docker-compose.yml
```

---

## 🔌 API Endpoints

### Productos

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/products` | Listar productos |
| `GET` | `/api/products/:slug` | Detalle por slug |

### Categorías y Marcas

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/categories` | Listar categorías |
| `GET` | `/api/brands` | Listar marcas |

### Carrito

| Método | Ruta | Descripción |
|--------|------|-------------|
| `GET` | `/api/carrito` | Ver carrito |
| `POST` | `/api/carrito` | Agregar item |
| `PATCH` | `/api/carrito/:id` | Actualizar cantidad |
| `DELETE` | `/api/carrito/:id` | Eliminar item |
| `DELETE` | `/api/carrito` | Vaciar carrito |

### Pedidos

| Método | Ruta | Descripción |
|--------|------|-------------|
| `POST` | `/api/orders/checkout` | Crear pedido |
| `GET` | `/api/orders/:id` | Ver pedido |

---

## 🗄️ Esquema de Base de Datos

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

---

## 🎨 Sistema de Diseño

| Elemento | Valor |
|----------|-------|
| **Tipografía** | Space Grotesk (display) + DM Sans (cuerpo) |
| **Acento** | Ember `#E85D04` |
| **Paleta** | Ink `#111111` · Parchment `#FAFAF8` · Paper `#FFFFFF` |
| **Movimiento** | Respeta `prefers-reduced-motion` |

---

## 🐳 Docker

```bash
# Iniciar todos los servicios
docker compose up -d

# Ver logs
docker compose logs -f

# Detener servicios
docker compose down

# Fresh start (eliminar volúmenes)
docker compose down -v

# Reconstruir
docker compose build --no-cache && docker compose up -d

# Acceder a PostgreSQL
docker compose exec db psql -U postgres -d shopping_cart
```

---

## ⚙️ Variables de Entorno

### API (`apps/api`)

| Variable | Default | Descripción |
|----------|---------|-------------|
| `DATABASE_URL` | `postgresql://postgres:postgres@db:5432/shopping_cart` | Conexión PostgreSQL |
| `PORT` | `3000` | Puerto del servidor |
| `HOST` | `0.0.0.0` | Host del servidor |
| `CORS_ORIGIN` | `http://localhost:5173` | Origen CORS |

### Admin (`apps/admin`)

| Variable | Default | Descripción |
|----------|---------|-------------|
| `APP_ENV` | `local` | Entorno |
| `APP_DEBUG` | `true` | Modo depuración |
| `DB_HOST` | `db` | Host DB |
| `DB_PORT` | `5432` | Puerto DB |
| `DB_DATABASE` | `shopping_cart` | Nombre DB |
| `DB_USERNAME` | `postgres` | Usuario DB |
| `DB_PASSWORD` | `postgres` | Contraseña DB |

---

## 📋 Comandos

```bash
# Instalar dependencias
pnpm install

# Desarrollo
pnpm dev

# Compilar todo
pnpm build

# Compilar una app específica
pnpm turbo build --filter=web
pnpm turbo build --filter=api

# Migraciones de BD
pnpm --filter api drizzle-kit generate
pnpm --filter api drizzle-kit migrate

# Lint y typecheck
pnpm lint
pnpm typecheck
```

---

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una branch (`git checkout -b feature/nueva-funcionalidad`)
3. Haz commit (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la branch (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

---

<div align="center">

Hecho con ❤️ usando **Vite**, **React**, **Fastify** y **Laravel**

</div>
