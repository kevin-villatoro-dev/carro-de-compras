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

<table>
  <tr>
    <td align="center" width="100%">
      <img src="docs/screenshots/home-desktop.png" width="100%">
      <br>
      <em>Desktop — Home</em>
    </td>
  </tr>
</table>

### 🔧 Panel de Administración

<table>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/admin-login.png" width="100%">
      <br>
      <em>Login</em>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/admin-dashboard.png" width="100%">
      <br>
      <em>Dashboard</em>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%">
      <img src="docs/screenshots/admin-products.png" width="100%">
      <br>
      <em>Productos</em>
    </td>
    <td align="center" width="50%">
      <img src="docs/screenshots/admin-orders.png" width="100%">
      <br>
      <em>Órdenes</em>
    </td>
  </tr>
</table>

---

## 🚀 Inicio Rápido

### Prerrequisitos

- **Docker** y Docker Compose
- **Node.js** 22+ (para desarrollo local)
- **pnpm** 9+

### Guía Rápida

```bash
# Git
git clone https://github.com/kevin-villatoro-dev/carro-de-compras.git ./

# Ejecutar Docker
docker compose up -d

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

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Ver el archivo [LICENSE](LICENSE) para más detalles.

---

<div align="center">

Hecho con ❤️ usando **Vite**, **React**, **Fastify** y **Laravel**

</div>