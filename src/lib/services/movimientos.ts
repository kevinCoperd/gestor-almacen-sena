import { api } from "@/lib/api";
import { Movimiento, TipoMovimiento } from "@/types";

export interface MovimientoInput {
  productoId: number;
  tipo: TipoMovimiento;
  cantidad: number;
  proveedorId?: number;
  observacion?: string;
}

export interface FiltroMovimientos {
  desde?: string;
  hasta?: string;
  productoId?: number;
}

export async function listarMovimientos(
  filtro: FiltroMovimientos = {}
): Promise<Movimiento[]> {
  const { data } = await api.get<Movimiento[]>("/movimientos", {
    params: filtro,
  });
  return data;
}

export async function registrarMovimiento(
  input: MovimientoInput
): Promise<Movimiento> {
  const { data } = await api.post<Movimiento>("/movimientos", input);
  return data;
}
