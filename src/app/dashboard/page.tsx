"use client";

import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@/components/ui/PageHeader";
import { obtenerResumenDashboard } from "@/lib/services/reportes";
import { formatearMoneda } from "@/lib/config";

export default function DashboardPage() {
  const resumen = useQuery({
    queryKey: ["reportes", "resumen"],
    queryFn: obtenerResumenDashboard,
  });

  const tarjetas = [
    { titulo: "Productos", valor: resumen.data?.totalProductos },
    { titulo: "Stock bajo", valor: resumen.data?.productosStockBajo },
    { titulo: "Movimientos hoy", valor: resumen.data?.movimientosHoy },
    {
      titulo: "Valor del inventario",
      valor:
        resumen.data?.valorInventario !== undefined
          ? formatearMoneda(resumen.data.valorInventario)
          : undefined,
    },
  ];

  return (
    <div>
      <PageHeader titulo="Panel" descripcion="Resumen general del almacén" />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tarjetas.map((tarjeta) => (
          <div
            key={tarjeta.titulo}
            className="rounded-lg border border-gray-200 bg-white p-5"
          >
            <p className="text-sm text-gray-500">{tarjeta.titulo}</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">
              {resumen.isLoading
                ? "…"
                : (tarjeta.valor ?? "—")}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
