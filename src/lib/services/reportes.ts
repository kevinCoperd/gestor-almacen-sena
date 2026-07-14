import { api } from "@/lib/api";
import { Movimiento, Producto } from "@/types";

export interface ResumenDashboard {
  totalProductos: number;
  productosStockBajo: number;
  movimientosHoy: number;
  valorInventario: number;
}

export interface ValorInventario {
  valorCompra: number;
  valorVenta: number;
}

export async function obtenerResumenDashboard(): Promise<ResumenDashboard> {
  const { data } = await api.get<ResumenDashboard>("/reportes/resumen");
  return data;
}

export async function obtenerReporteStock(): Promise<Producto[]> {
  const { data } = await api.get<Producto[]>("/reportes/stock");
  return data;
}

export async function obtenerMovimientosPorFecha(
  desde: string,
  hasta: string
): Promise<Movimiento[]> {
  const { data } = await api.get<Movimiento[]>("/reportes/movimientos", {
    params: { desde, hasta },
  });
  return data;
}

export async function obtenerValorInventario(): Promise<ValorInventario> {
  const { data } = await api.get<ValorInventario>("/reportes/valor-inventario");
  return data;
}
