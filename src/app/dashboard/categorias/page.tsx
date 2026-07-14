"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { CategoriaForm } from "@/components/categorias/CategoriaForm";
import { useEntityQuery } from "@/hooks/useEntityQuery";
import {
  actualizarCategoria,
  crearCategoria,
  eliminarCategoria,
  listarCategorias,
  CategoriaInput,
} from "@/lib/services/categorias";
import { Categoria } from "@/types";

export default function CategoriasPage() {
  const { lista, crear, actualizar, eliminar } = useEntityQuery<
    Categoria,
    CategoriaInput
  >({
    queryKey: "categorias",
    listar: listarCategorias,
    crear: crearCategoria,
    actualizar: actualizarCategoria,
    eliminar: eliminarCategoria,
  });

  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState<Categoria | null>(null);

  function abrirNueva() {
    setEditando(null);
    setModalAbierto(true);
  }

  function abrirEdicion(categoria: Categoria) {
    setEditando(categoria);
    setModalAbierto(true);
  }

  function handleSubmit(input: CategoriaInput) {
    if (editando) {
      actualizar.mutate(
        { id: editando.id, input },
        { onSuccess: () => setModalAbierto(false) }
      );
    } else {
      crear.mutate(input, { onSuccess: () => setModalAbierto(false) });
    }
  }

  function handleEliminar(categoria: Categoria) {
    if (confirm(`¿Eliminar la categoría "${categoria.nombre}"?`)) {
      eliminar.mutate(categoria.id);
    }
  }

  return (
    <div>
      <PageHeader
        titulo="Categorías"
        descripcion="Clasificación de productos"
        accion={
          <button
            onClick={abrirNueva}
            className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Nueva categoría
          </button>
        }
      />
      <DataTable
        columnas={["Nombre", "Descripción", ""]}
        datos={lista.data ?? []}
        cargando={lista.isLoading}
        error={lista.isError}
        renderFila={(categoria) => (
          <tr key={categoria.id}>
            <td className="px-4 py-3 font-medium text-gray-900">
              {categoria.nombre}
            </td>
            <td className="px-4 py-3 text-gray-500">
              {categoria.descripcion || "—"}
            </td>
            <td className="px-4 py-3 text-right">
              <button
                onClick={() => abrirEdicion(categoria)}
                className="mr-3 text-sm font-medium text-gray-700 hover:underline"
              >
                Editar
              </button>
              <button
                onClick={() => handleEliminar(categoria)}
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
        titulo={editando ? "Editar categoría" : "Nueva categoría"}
      >
        <CategoriaForm
          inicial={editando ?? undefined}
          onSubmit={handleSubmit}
          onCancelar={() => setModalAbierto(false)}
          enviando={crear.isPending || actualizar.isPending}
        />
      </Modal>
    </div>
  );
}
