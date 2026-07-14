import { api } from "@/lib/api";
import { Rol, Usuario } from "@/types";

export interface UsuarioInput {
  nombre: string;
  email: string;
  password?: string;
  rol: Rol;
}

export async function listarUsuarios(): Promise<Usuario[]> {
  const { data } = await api.get<Usuario[]>("/usuarios");
  return data;
}

export async function crearUsuario(input: UsuarioInput): Promise<Usuario> {
  const { data } = await api.post<Usuario>("/usuarios", input);
  return data;
}

export async function actualizarUsuario(
  id: number,
  input: UsuarioInput
): Promise<Usuario> {
  const { data } = await api.put<Usuario>(`/usuarios/${id}`, input);
  return data;
}

export async function eliminarUsuario(id: number): Promise<void> {
  await api.delete(`/usuarios/${id}`);
}
