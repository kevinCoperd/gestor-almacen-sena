"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { MovimientoForm } from "@/components/movimientos/MovimientoForm";
import {
  listarMovimientos,
  registrarMovimiento,
} from "@/lib/services/movimientos";

export default function MovimientosPage() {
  const queryClient = useQueryClient();
  const [modalAbierto, setModalAbierto] = useState(false);

  const lista = useQuery({
    queryKey: ["movimientos"],
    queryFn: () => listarMovimientos(),
  });

  const registrar = useMutation({
    mutationFn: registrarMovimiento,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["movimientos"] });
      queryClient.invalidateQueries({ queryKey: ["productos"] });
      setModalAbierto(false);
    },
  });

  return (
    <div>
      <PageHeader
        titulo="Movimientos"
        descripcion="Entradas y salidas de inventario"
        accion={
          <button
            onClick={() => setModalAbierto(true)}
            className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Registrar movimiento
          </button>
        }
      />
      <DataTable
        columnas={[
          "Fecha",
          "Producto",
          "Tipo",
          "Cantidad",
          "Proveedor",
          "Usuario",
        ]}
        datos={lista.data ?? []}
        cargando={lista.isLoading}
        error={lista.isError}
        renderFila={(movimiento) => (
          <tr key={movimiento.id}>
            <td className="px-4 py-3 text-gray-500">
              {new Date(movimiento.fecha).toLocaleString()}
            </td>
            <td className="px-4 py-3 font-medium text-gray-900">
              {movimiento.producto.nombre}
            </td>
            <td className="px-4 py-3">
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  movimiento.tipo === "ENTRADA"
                    ? "bg-green-100 text-green-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {movimiento.tipo}
              </span>
            </td>
            <td className="px-4 py-3 text-gray-500">{movimiento.cantidad}</td>
            <td className="px-4 py-3 text-gray-500">
              {movimiento.proveedor?.nombre ?? "—"}
            </td>
            <td className="px-4 py-3 text-gray-500">
              {movimiento.usuario.nombre}
            </td>
          </tr>
        )}
      />

      <Modal
        abierto={modalAbierto}
        onCerrar={() => setModalAbierto(false)}
        titulo="Registrar movimiento"
      >
        <MovimientoForm
          onSubmit={(input) => registrar.mutate(input)}
          onCancelar={() => setModalAbierto(false)}
          enviando={registrar.isPending}
        />
      </Modal>
    </div>
  );
}
