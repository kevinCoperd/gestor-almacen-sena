"use client";

import { FormEvent, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Field, inputClass } from "@/components/ui/Field";
import { MovimientoInput } from "@/lib/services/movimientos";
import { listarProductos } from "@/lib/services/productos";
import { listarProveedores } from "@/lib/services/proveedores";
import { TipoMovimiento } from "@/types";

interface MovimientoFormProps {
  onSubmit: (input: MovimientoInput) => void;
  onCancelar: () => void;
  enviando?: boolean;
}

export function MovimientoForm({
  onSubmit,
  onCancelar,
  enviando,
}: MovimientoFormProps) {
  const { data: productos = [] } = useQuery({
    queryKey: ["productos"],
    queryFn: listarProductos,
  });
  const { data: proveedores = [] } = useQuery({
    queryKey: ["proveedores"],
    queryFn: listarProveedores,
  });

  const [productoId, setProductoId] = useState("");
  const [tipo, setTipo] = useState<TipoMovimiento>("ENTRADA");
  const [cantidad, setCantidad] = useState("1");
  const [proveedorId, setProveedorId] = useState("");
  const [observacion, setObservacion] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit({
      productoId: Number(productoId),
      tipo,
      cantidad: Number(cantidad),
      proveedorId:
        tipo === "ENTRADA" && proveedorId ? Number(proveedorId) : undefined,
      observacion,
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="Tipo">
        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value as TipoMovimiento)}
          className={inputClass}
        >
          <option value="ENTRADA">Entrada</option>
          <option value="SALIDA">Salida</option>
        </select>
      </Field>
      <Field label="Producto">
        <select
          required
          value={productoId}
          onChange={(e) => setProductoId(e.target.value)}
          className={inputClass}
        >
          <option value="" disabled>
            Selecciona un producto
          </option>
          {productos.map((producto) => (
            <option key={producto.id} value={producto.id}>
              {producto.nombre} ({producto.sku})
            </option>
          ))}
        </select>
      </Field>
      <Field label="Cantidad">
        <input
          required
          type="number"
          min="1"
          value={cantidad}
          onChange={(e) => setCantidad(e.target.value)}
          className={inputClass}
        />
      </Field>
      {tipo === "ENTRADA" && (
        <Field label="Proveedor">
          <select
            value={proveedorId}
            onChange={(e) => setProveedorId(e.target.value)}
            className={inputClass}
          >
            <option value="">Sin proveedor</option>
            {proveedores.map((proveedor) => (
              <option key={proveedor.id} value={proveedor.id}>
                {proveedor.nombre}
              </option>
            ))}
          </select>
        </Field>
      )}
      <Field label="Observación">
        <textarea
          value={observacion}
          onChange={(e) => setObservacion(e.target.value)}
          className={inputClass}
          rows={2}
        />
      </Field>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancelar}
          className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={enviando}
          className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
        >
          {enviando ? "Registrando..." : "Registrar"}
        </button>
      </div>
    </form>
  );
}
