"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { configNegocio } from "@/lib/config";
import { useAuth } from "@/context/AuthContext";

const ENLACES = [
  { href: "/dashboard", label: "Panel" },
  { href: "/dashboard/productos", label: "Productos" },
  { href: "/dashboard/categorias", label: "Categorías" },
  { href: "/dashboard/proveedores", label: "Proveedores" },
  { href: "/dashboard/movimientos", label: "Movimientos" },
  { href: "/dashboard/reportes", label: "Reportes" },
  { href: "/dashboard/usuarios", label: "Usuarios", soloAdmin: true },
];

export function Sidebar() {
  const pathname = usePathname();
  const { usuario } = useAuth();
  const esAdmin = usuario?.rol === "ADMIN";

  return (
    <aside className="w-60 shrink-0 border-r border-gray-200 bg-white">
      <div className="px-4 py-4 text-lg font-semibold text-gray-900">
        {configNegocio.nombre}
      </div>
      <nav className="flex flex-col gap-1 px-2">
        {ENLACES.filter((enlace) => !enlace.soloAdmin || esAdmin).map(
          (enlace) => {
            const activo =
              enlace.href === "/dashboard"
                ? pathname === enlace.href
                : pathname.startsWith(enlace.href);
            return (
              <Link
                key={enlace.href}
                href={enlace.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  activo
                    ? "bg-gray-900 text-white"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                {enlace.label}
              </Link>
            );
          }
        )}
      </nav>
    </aside>
  );
}
