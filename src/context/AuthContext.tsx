"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import Cookies from "js-cookie";
import { TOKEN_COOKIE } from "@/lib/constants";
import {
  login as loginRequest,
  registrar as registrarRequest,
  RegistroRequest,
} from "@/lib/auth-service";
import { LoginRequest, LoginResponse, Usuario } from "@/types";

interface AuthContextValue {
  usuario: Usuario | null;
  cargando: boolean;
  login: (credenciales: LoginRequest) => Promise<void>;
  registrar: (datos: RegistroRequest) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const USUARIO_STORAGE_KEY = "almacen_usuario";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [cargando, setCargando] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // localStorage/cookies solo existen en el navegador: hidratar sesión tras montar.
    const usuarioGuardado = localStorage.getItem(USUARIO_STORAGE_KEY);
    const token = Cookies.get(TOKEN_COOKIE);
    const usuarioSesion =
      usuarioGuardado && token ? (JSON.parse(usuarioGuardado) as Usuario) : null;

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUsuario(usuarioSesion);
    setCargando(false);
  }, []);

  function guardarSesion({ token, usuario: usuarioSesion }: LoginResponse) {
    Cookies.set(TOKEN_COOKIE, token, { expires: 1, sameSite: "strict" });
    localStorage.setItem(USUARIO_STORAGE_KEY, JSON.stringify(usuarioSesion));
    setUsuario(usuarioSesion);
    router.push("/dashboard");
  }

  async function login(credenciales: LoginRequest) {
    guardarSesion(await loginRequest(credenciales));
  }

  async function registrar(datos: RegistroRequest) {
    guardarSesion(await registrarRequest(datos));
  }

  function logout() {
    Cookies.remove(TOKEN_COOKIE);
    localStorage.removeItem(USUARIO_STORAGE_KEY);
    setUsuario(null);
    router.push("/login");
  }

  return (
    <AuthContext.Provider
      value={{ usuario, cargando, login, registrar, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de AuthProvider");
  }
  return context;
}
