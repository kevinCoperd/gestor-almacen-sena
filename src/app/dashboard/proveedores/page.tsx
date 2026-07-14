"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { ProveedorForm } from "@/components/proveedores/ProveedorForm";
import { useEntityQuery } from "@/hooks/useEntityQuery";
import {
  actualizarProveedor,
  crearProveedor,
  eliminarProveedor,
  listarProveedores,
  ProveedorInput,
} from "@/lib/services/proveedores";
import { Proveedor } from "@/types";

export default function ProveedoresPage() {
  const { lista, crear, actualizar, eliminar } = useEntityQuery<
    Proveedor,
    ProveedorInput
  >({
    queryKey: "proveedores",
    listar: listarProveedores,
    crear: crearProveedor,
    actualizar: actualizarProveedor,
    eliminar: eliminarProveedor,
  });

  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState<Proveedor | null>(null);

  function abrirNuevo() {
    setEditando(null);
    setModalAbierto(true);
  }

  function abrirEdicion(proveedor: Proveedor) {
    setEditando(proveedor);
    setModalAbierto(true);
  }

  function handleSubmit(input: ProveedorInput) {
    if (editando) {
      actualizar.mutate(
        { id: editando.id, input },
        { onSuccess: () => setModalAbierto(false) }
      );
    } else {
      crear.mutate(input, { onSuccess: () => setModalAbierto(false) });
    }
  }

  function handleEliminar(proveedor: Proveedor) {
    if (confirm(`¿Eliminar el proveedor "${proveedor.nombre}"?`)) {
      eliminar.mutate(proveedor.id);
    }
  }

  return (
    <div>
      <PageHeader
        titulo="Proveedores"
        descripcion="Proveedores registrados"
        accion={
          <button
            onClick={abrirNuevo}
            className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Nuevo proveedor
          </button>
        }
      />
      <DataTable
        columnas={["Nombre", "Documento/NIT", "Teléfono", "Email", ""]}
        datos={lista.data ?? []}
        cargando={lista.isLoading}
        error={lista.isError}
        renderFila={(proveedor) => (
          <tr key={proveedor.id}>
            <td className="px-4 py-3 font-medium text-gray-900">
              {proveedor.nombre}
            </td>
            <td className="px-4 py-3 text-gray-500">{proveedor.documento}</td>
            <td className="px-4 py-3 text-gray-500">
              {proveedor.telefono || "—"}
            </td>
            <td className="px-4 py-3 text-gray-500">
              {proveedor.email || "—"}
            </td>
            <td className="px-4 py-3 text-right">
              <button
                onClick={() => abrirEdicion(proveedor)}
                className="mr-3 text-sm font-medium text-gray-700 hover:underline"
              >
                Editar
              </button>
              <button
                onClick={() => handleEliminar(proveedor)}
                className="text-sm font-medium text-red-600 hover:underline"
              >
                Eliminar
              </button>
            </td>
          </tr>
        )}
      />

      <Modal
        abierto={modalAbierto}
        onCerrar={() => setModalAbierto(false)}
        titulo={editando ? "Editar proveedor" : "Nuevo proveedor"}
      >
        <ProveedorForm
          inicial={editando ?? undefined}
          onSubmit={handleSubmit}
          onCancelar={() => setModalAbierto(false)}
          enviando={crear.isPending || actualizar.isPending}
        />
      </Modal>
    </div>
  );
}
