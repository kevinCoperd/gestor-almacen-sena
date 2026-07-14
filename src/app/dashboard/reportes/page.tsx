"use client";

import { FormEvent, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { formatearMoneda } from "@/lib/config";
import {
  obtenerMovimientosPorFecha,
  obtenerReporteStock,
  obtenerValorInventario,
} from "@/lib/services/reportes";

function hoyISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function ReportesPage() {
  const stock = useQuery({
    queryKey: ["reportes", "stock"],
    queryFn: obtenerReporteStock,
  });

  const valorInventario = useQuery({
    queryKey: ["reportes", "valor-inventario"],
    queryFn: obtenerValorInventario,
  });

  const [desde, setDesde] = useState(hoyISO());
  const [hasta, setHasta] = useState(hoyISO());
  const [rangoConsultado, setRangoConsultado] = useState({
    desde: hoyISO(),
    hasta: hoyISO(),
  });

  const movimientos = useQuery({
    queryKey: ["reportes", "movimientos", rangoConsultado],
    queryFn: () =>
      obtenerMovimientosPorFecha(rangoConsultado.desde, rangoConsultado.hasta),
  });

  function handleFiltrar(event: FormEvent) {
    event.preventDefault();
    setRangoConsultado({ desde, hasta });
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <PageHeader
          titulo="Reportes"
          descripcion="Reportes básicos del almacén"
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">Valor del inventario (compra)</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">
              {valorInventario.data
                ? formatearMoneda(valorInventario.data.valorCompra)
                : "—"}
            </p>
          </div>
          <div className="rounded-lg border border-gray-200 bg-white p-5">
            <p className="text-sm text-gray-500">Valor del inventario (venta)</p>
            <p className="mt-2 text-2xl font-semibold text-gray-900">
              {valorInventario.data
                ? formatearMoneda(valorInventario.data.valorVenta)
                : "—"}
            </p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase text-gray-500">
          Stock actual
        </h2>
        <DataTable
          columnas={["SKU", "Nombre", "Categoría", "Stock actual", "Stock mínimo"]}
          datos={stock.data ?? []}
          cargando={stock.isLoading}
          error={stock.isError}
          renderFila={(producto) => (
            <tr key={producto.id}>
              <td className="px-4 py-3 text-gray-500">{producto.sku}</td>
              <td className="px-4 py-3 font-medium text-gray-900">
                {producto.nombre}
              </td>
              <td className="px-4 py-3 text-gray-500">
                {producto.categoria?.nombre ?? "—"}
              </td>
              <td className="px-4 py-3 text-gray-500">
                {producto.stockActual}
              </td>
              <td className="px-4 py-3 text-gray-500">
                {producto.stockMinimo}
              </td>
            </tr>
          )}
        />
      </div>

      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase text-gray-500">
          Movimientos por fecha
        </h2>
        <form onSubmit={handleFiltrar} className="mb-3 flex items-end gap-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Desde
            </label>
            <input
              type="date"
              value={desde}
              onChange={(e) => setDesde(e.target.value)}
              className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Hasta
            </label>
            <input
              type="date"
              value={hasta}
              onChange={(e) => setHasta(e.target.value)}
              className="rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900"
            />
          </div>
          <button
            type="submit"
            className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Filtrar
          </button>
        </form>
        <DataTable
          columnas={["Fecha", "Producto", "Tipo", "Cantidad", "Usuario"]}
          datos={movimientos.data ?? []}
          cargando={movimientos.isLoading}
          error={movimientos.isError}
          renderFila={(movimiento) => (
            <tr key={movimiento.id}>
              <td className="px-4 py-3 text-gray-500">
                {new Date(movimiento.fecha).toLocaleString()}
              </td>
              <td className="px-4 py-3 font-medium text-gray-900">
                {movimiento.producto.nombre}
              </td>
              <td className="px-4 py-3 text-gray-500">{movimiento.tipo}</td>
              <td className="px-4 py-3 text-gray-500">
                {movimiento.cantidad}
              </td>
              <td className="px-4 py-3 text-gray-500">
                {movimiento.usuario.nombre}
              </td>
            </tr>
          )}
        />
      </div>
    </div>
  );
}
