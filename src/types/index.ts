export type Rol = "ADMIN" | "ALMACENISTA";

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  rol: Rol;
}

export interface Categoria {
  id: number;
  nombre: string;
  descripcion?: string;
}

export interface Proveedor {
  id: number;
  nombre: string;
  documento: string;
  telefono?: string;
  email?: string;
  direccion?: string;
}

export interface Producto {
  id: number;
  sku: string;
  nombre: string;
  descripcion?: string;
  categoria: Categoria;
  unidadMedida: string;
  precioCompra: number;
  precioVenta: number;
  stockActual: number;
  stockMinimo: number;
}

export type TipoMovimiento = "ENTRADA" | "SALIDA";

export interface Movimiento {
  id: number;
  producto: Producto;
  tipo: TipoMovimiento;
  cantidad: number;
  fecha: string;
  proveedor?: Proveedor;
  usuario: Usuario;
  observacion?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  usuario: Usuario;
}
