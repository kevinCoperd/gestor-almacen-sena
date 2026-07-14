import { api } from "./api";
import { LoginRequest, LoginResponse } from "@/types";

export interface RegistroRequest {
  nombre: string;
  email: string;
  password: string;
}

export async function login(credenciales: LoginRequest): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>("/auth/login", credenciales);
  return data;
}

export async function registrar(datos: RegistroRequest): Promise<LoginResponse> {
  const { data } = await api.post<LoginResponse>("/auth/registro", datos);
  return data;
}
