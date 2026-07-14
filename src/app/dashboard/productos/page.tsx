"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { ProductoForm } from "@/components/productos/ProductoForm";
import { useEntityQuery } from "@/hooks/useEntityQuery";
import {
  actualizarProducto,
  crearProducto,
  eliminarProducto,
  listarProductos,
  ProductoInput,
} from "@/lib/services/productos";
import { Producto } from "@/types";
import { formatearMoneda } from "@/lib/config";

export default function ProductosPage() {
  const { lista, crear, actualizar, eliminar } = useEntityQuery<
    Producto,
    ProductoInput
  >({
    queryKey: "productos",
    listar: listarProductos,
    crear: crearProducto,
    actualizar: actualizarProducto,
    eliminar: eliminarProducto,
  });

  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState<Producto | null>(null);

  function abrirNuevo() {
    setEditando(null);
    setModalAbierto(true);
  }

  function abrirEdicion(producto: Producto) {
    setEditando(producto);
    setModalAbierto(true);
  }

  function handleSubmit(input: ProductoInput) {
    if (editando) {
      actualizar.mutate(
        { id: editando.id, input },
        { onSuccess: () => setModalAbierto(false) }
      );
    } else {
      crear.mutate(input, { onSuccess: () => setModalAbierto(false) });
    }
  }

  function handleEliminar(producto: Producto) {
    if (confirm(`¿Eliminar el producto "${producto.nombre}"?`)) {
      eliminar.mutate(producto.id);
    }
  }

  return (
    <div>
      <PageHeader
        titulo="Productos"
        descripcion="Catálogo de productos del almacén"
        accion={
          <button
            onClick={abrirNuevo}
            className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Nuevo producto
          </button>
        }
      />
      <DataTable
        columnas={[
          "SKU",
          "Nombre",
          "Categoría",
          "Precio venta",
          "Stock actual",
          "Stock mínimo",
          "",
        ]}
        datos={lista.data ?? []}
        cargando={lista.isLoading}
        error={lista.isError}
        renderFila={(producto) => {
          const stockBajo = producto.stockActual <= producto.stockMinimo;
          return (
            <tr key={producto.id} className={stockBajo ? "bg-red-50" : ""}>
              <td className="px-4 py-3 text-gray-500">{producto.sku}</td>
              <td className="px-4 py-3 font-medium text-gray-900">
                {producto.nombre}
              </td>
              <td className="px-4 py-3 text-gray-500">
                {producto.categoria?.nombre ?? "—"}
              </td>
              <td className="px-4 py-3 text-gray-500">
                {formatearMoneda(producto.precioVenta)}
              </td>
              <td
                className={`px-4 py-3 font-medium ${
                  stockBajo ? "text-red-600" : "text-gray-900"
                }`}
              >
                {producto.stockActual}
              </td>
              <td className="px-4 py-3 text-gray-500">
                {producto.stockMinimo}
              </td>
              <td className="px-4 py-3 text-right">
                <button
                  onClick={() => abrirEdicion(producto)}
                  className="mr-3 text-sm font-medium text-gray-700 hover:underline"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleEliminar(producto)}
                  className="text-sm font-medium text-red-600 hover:underline"
                >
                  Eliminar
                </button>
              </td>
            </tr>
          );
        }}
      />

      <Modal
        abierto={modalAbierto}
        onCerrar={() => setModalAbierto(false)}
        titulo={editando ? "Editar producto" : "Nuevo producto"}
      >
        <ProductoForm
          inicial={editando ?? undefined}
          onSubmit={handleSubmit}
          onCancelar={() => setModalAbierto(false)}
          enviando={crear.isPending || actualizar.isPending}
        />
      </Modal>
    </div>
  );
}
