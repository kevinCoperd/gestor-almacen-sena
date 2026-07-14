"use client";

import { useAuth } from "@/context/AuthContext";

export function Navbar() {
  const { usuario, logout } = useAuth();

  return (
    <header className="flex h-14 items-center justify-between border-b border-gray-200 bg-white px-6">
      <span className="text-sm text-gray-500">
        {usuario ? `Hola, ${usuario.nombre}` : ""}
      </span>
      <button
        onClick={logout}
        className="rounded-md px-3 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-100"
      >
        Cerrar sesión
      </button>
    </header>
  );
}
