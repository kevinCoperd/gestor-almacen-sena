import { api } from "@/lib/api";
import { Categoria } from "@/types";

export type CategoriaInput = Omit<Categoria, "id">;

export async function listarCategorias(): Promise<Categoria[]> {
  const { data } = await api.get<Categoria[]>("/categorias");
  return data;
}

export async function crearCategoria(input: CategoriaInput): Promise<Categoria> {
  const { data } = await api.post<Categoria>("/categorias", input);
  return data;
}

export async function actualizarCategoria(
  id: number,
  input: CategoriaInput
): Promise<Categoria> {
  const { data } = await api.put<Categoria>(`/categorias/${id}`, input);
  return data;
}

export async function eliminarCategoria(id: number): Promise<void> {
  await api.delete(`/categorias/${id}`);
}
