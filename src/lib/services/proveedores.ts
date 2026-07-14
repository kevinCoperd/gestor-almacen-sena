import { api } from "@/lib/api";
import { Proveedor } from "@/types";

export type ProveedorInput = Omit<Proveedor, "id">;

export async function listarProveedores(): Promise<Proveedor[]> {
  const { data } = await api.get<Proveedor[]>("/proveedores");
  return data;
}

export async function crearProveedor(input: ProveedorInput): Promise<Proveedor> {
  const { data } = await api.post<Proveedor>("/proveedores", input);
  return data;
}

export async function actualizarProveedor(
  id: number,
  input: ProveedorInput
): Promise<Proveedor> {
  const { data } = await api.put<Proveedor>(`/proveedores/${id}`, input);
  return data;
}

export async function eliminarProveedor(id: number): Promise<void> {
  await api.delete(`/proveedores/${id}`);
}
