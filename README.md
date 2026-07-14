# Gestor de Almacén — Front-end

Front-end del sistema modular de gestión de inventario/almacén (proyecto SENA). Construido con Next.js 16 (App Router), TypeScript, Tailwind CSS, React Query y Axios. Se conecta a un backend Spring Boot + MySQL.

## Requisitos

- Node.js 22+
- Backend Spring Boot corriendo (ver carpeta `back-end` del proyecto)

## Configuración

```bash
cp .env.example .env.local
```

Variables:

- `NEXT_PUBLIC_API_URL` — URL base de la API REST del backend (por defecto `http://localhost:8080/api`)

## Desarrollo

```bash
npm install
npm run dev
```

Abrir [http://localhost:3000](http://localhost:3000).

## Estructura

```
src/
  app/
    login/            Pantalla de login
    dashboard/         Layout protegido (sidebar + navbar) y módulos:
      productos/
      categorias/
      proveedores/
      movimientos/
      reportes/
      usuarios/
    providers.tsx       React Query + AuthProvider
  components/
    layout/             Sidebar, Navbar
    ui/                  Componentes reutilizables (PageHeader, DataTable)
  context/
    AuthContext.tsx      Estado de sesión y JWT
  lib/
    api.ts               Instancia Axios con interceptor JWT
    auth-service.ts       Llamadas de autenticación
    constants.ts           Constantes compartidas (nombre de cookie)
  types/
    index.ts              Tipos de dominio (Producto, Categoria, Proveedor, Movimiento, Usuario)
  middleware.ts           Protección de rutas /dashboard por cookie de sesión
```

## Scripts

```bash
npm run dev      # servidor de desarrollo
npm run build    # build de producción
npm run start    # servidor de producción
npm run lint     # eslint
```

## Estado

Esqueleto inicial: rutas, layout, autenticación JWT (contexto + middleware) y páginas de cada módulo listas para conectarse a los endpoints REST del backend. Falta integrar llamadas reales (React Query) a cada módulo.
# gestor-almacen-sena
