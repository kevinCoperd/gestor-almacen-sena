import { api } from "@/lib/api";
import { Producto } from "@/types";

export interface ProductoInput {
  sku: string;
  nombre: string;
  descripcion?: string;
  categoriaId: number;
  unidadMedida: string;
  precioCompra: number;
  precioVenta: number;
  stockMinimo: number;
}

export async function listarProductos(): Promise<Producto[]> {
  const { data } = await api.get<Producto[]>("/productos");
  return data;
}

export async function listarProductosStockBajo(): Promise<Producto[]> {
  const { data } = await api.get<Producto[]>("/productos/stock-bajo");
  return data;
}

export async function crearProducto(input: ProductoInput): Promise<Producto> {
  const { data } = await api.post<Producto>("/productos", input);
  return data;
}

export async function actualizarProducto(
  id: number,
  input: ProductoInput
): Promise<Producto> {
  const { data } = await api.put<Producto>(`/productos/${id}`, input);
  return data;
}

export async function eliminarProducto(id: number): Promise<void> {
  await api.delete(`/productos/${id}`);
}
