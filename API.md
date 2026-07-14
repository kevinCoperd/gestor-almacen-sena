# Contrato API — Gestor de Almacén

Este documento define exactamente los endpoints REST que el front-end espera del backend
(Spring Boot). Base URL configurable vía `NEXT_PUBLIC_API_URL` (por defecto
`http://localhost:8080/api`).

Todas las rutas van bajo ese prefijo, ej: `POST /auth/login` → `http://localhost:8080/api/auth/login`.

## Autenticación

Todas las rutas protegidas esperan header:

```
Authorization: Bearer <token JWT>
```

Si el token es inválido/expiró, el backend debe responder `401`. El front intercepta
cualquier `401` y redirige a `/login` limpiando la sesión.

### POST /auth/login

Request:
```json
{ "email": "string", "password": "string" }
```

Response `200`:
```json
{
  "token": "string",
  "usuario": { "id": 1, "nombre": "string", "email": "string", "rol": "ADMIN" }
}
```

`rol` es `"ADMIN"` o `"ALMACENISTA"`.

### POST /auth/registro

Request:
```json
{ "nombre": "string", "email": "string", "password": "string" }
```

Response `200`: igual forma que `/auth/login` (auto-login tras registrarse).

## Categorías

| Método | Ruta | Body | Response |
|---|---|---|---|
| GET | /categorias | — | `Categoria[]` |
| POST | /categorias | `CategoriaInput` | `Categoria` |
| PUT | /categorias/{id} | `CategoriaInput` | `Categoria` |
| DELETE | /categorias/{id} | — | `204` |

```ts
Categoria = { id: number, nombre: string, descripcion?: string }
CategoriaInput = { nombre: string, descripcion?: string }
```

## Proveedores

| Método | Ruta | Body | Response |
|---|---|---|---|
| GET | /proveedores | — | `Proveedor[]` |
| POST | /proveedores | `ProveedorInput` | `Proveedor` |
| PUT | /proveedores/{id} | `ProveedorInput` | `Proveedor` |
| DELETE | /proveedores/{id} | — | `204` |

```ts
Proveedor = { id: number, nombre: string, documento: string, telefono?: string, email?: string, direccion?: string }
ProveedorInput = Omit<Proveedor, "id">
```

## Productos

| Método | Ruta | Body | Response |
|---|---|---|---|
| GET | /productos | — | `Producto[]` |
| GET | /productos/stock-bajo | — | `Producto[]` (stockActual <= stockMinimo) |
| POST | /productos | `ProductoInput` | `Producto` |
| PUT | /productos/{id} | `ProductoInput` | `Producto` |
| DELETE | /productos/{id} | — | `204` |

```ts
Producto = {
  id: number, sku: string, nombre: string, descripcion?: string,
  categoria: Categoria, unidadMedida: string,
  precioCompra: number, precioVenta: number,
  stockActual: number, stockMinimo: number
}

ProductoInput = {
  sku: string, nombre: string, descripcion?: string,
  categoriaId: number, unidadMedida: string,
  precioCompra: number, precioVenta: number, stockMinimo: number
}
```

`stockActual` NO se envía desde el front: se crea en 0 (o el valor que defina el backend)
y solo cambia a través de `/movimientos`.

## Movimientos

| Método | Ruta | Body / Query | Response |
|---|---|---|---|
| GET | /movimientos | query: `desde`, `hasta`, `productoId` (todos opcionales) | `Movimiento[]` |
| POST | /movimientos | `MovimientoInput` | `Movimiento` |

```ts
Movimiento = {
  id: number, producto: Producto, tipo: "ENTRADA" | "SALIDA",
  cantidad: number, fecha: string (ISO), proveedor?: Proveedor,
  usuario: Usuario, observacion?: string
}

MovimientoInput = {
  productoId: number, tipo: "ENTRADA" | "SALIDA", cantidad: number,
  proveedorId?: number, observacion?: string
}
```

El backend debe:
- Tomar el `usuario` del JWT (no del body).
- Recalcular `stockActual` del producto: `+cantidad` en ENTRADA, `-cantidad` en SALIDA.
- Rechazar SALIDA si `cantidad > stockActual` (400).

## Usuarios

| Método | Ruta | Body | Response |
|---|---|---|---|
| GET | /usuarios | — | `Usuario[]` |
| POST | /usuarios | `UsuarioInput` (password requerido) | `Usuario` |
| PUT | /usuarios/{id} | `UsuarioInput` (password opcional) | `Usuario` |
| DELETE | /usuarios/{id} | — | `204` |

```ts
Usuario = { id: number, nombre: string, email: string, rol: "ADMIN" | "ALMACENISTA" }
UsuarioInput = { nombre: string, email: string, password?: string, rol: "ADMIN" | "ALMACENISTA" }
```

Solo un usuario con `rol: "ADMIN"` debería poder llamar estos endpoints (403 si no).

## Reportes

| Método | Ruta | Query | Response |
|---|---|---|---|
| GET | /reportes/resumen | — | `ResumenDashboard` |
| GET | /reportes/stock | — | `Producto[]` |
| GET | /reportes/movimientos | `desde`, `hasta` (fechas `YYYY-MM-DD`) | `Movimiento[]` |
| GET | /reportes/valor-inventario | — | `ValorInventario` |

```ts
ResumenDashboard = {
  totalProductos: number,
  productosStockBajo: number,
  movimientosHoy: number,
  valorInventario: number
}

ValorInventario = { valorCompra: number, valorVenta: number }
```

`valorCompra` = Σ(stockActual × precioCompra), `valorVenta` = Σ(stockActual × precioVenta).

## Errores

Formato esperado para respuestas de error (4xx/5xx):

```json
{ "mensaje": "string" }
```

El front no depende hoy de un formato estricto de error salvo el status code
(401 dispara logout), pero se recomienda esta forma para mostrar mensajes al usuario
más adelante.

## CORS

El backend debe permitir origen `http://localhost:3000` (dev) con credenciales/headers
`Authorization`, `Content-Type`.
