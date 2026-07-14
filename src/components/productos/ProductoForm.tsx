"use client";

import { FormEvent, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Field, inputClass } from "@/components/ui/Field";
import { Producto } from "@/types";
import { ProductoInput } from "@/lib/services/productos";
import { listarCategorias } from "@/lib/services/categorias";

interface ProductoFormProps {
  inicial?: Producto;
  onSubmit: (input: ProductoInput) => void;
  onCancelar: () => void;
  enviando?: boolean;
}

export function ProductoForm({
  inicial,
  onSubmit,
  onCancelar,
  enviando,
}: ProductoFormProps) {
  const { data: categorias = [] } = useQuery({
    queryKey: ["categorias"],
    queryFn: listarCategorias,
  });

  const [sku, setSku] = useState(inicial?.sku ?? "");
  const [nombre, setNombre] = useState(inicial?.nombre ?? "");
  const [descripcion, setDescripcion] = useState(inicial?.descripcion ?? "");
  const [categoriaId, setCategoriaId] = useState(
    inicial?.categoria.id ? String(inicial.categoria.id) : ""
  );
  const [unidadMedida, setUnidadMedida] = useState(
    inicial?.unidadMedida ?? "unidad"
  );
  const [precioCompra, setPrecioCompra] = useState(
    inicial ? String(inicial.precioCompra) : ""
  );
  const [precioVenta, setPrecioVenta] = useState(
    inicial ? String(inicial.precioVenta) : ""
  );
  const [stockMinimo, setStockMinimo] = useState(
    inicial ? String(inicial.stockMinimo) : "0"
  );

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit({
      sku,
      nombre,
      descripcion,
      categoriaId: Number(categoriaId),
      unidadMedida,
      precioCompra: Number(precioCompra),
      precioVenta: Number(precioVenta),
      stockMinimo: Number(stockMinimo),
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <Field label="SKU">
        <input
          required
          value={sku}
          onChange={(e) => setSku(e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Nombre">
        <input
          required
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Descripción">
        <textarea
          value={descripcion}
          onChange={(e) => setDescripcion(e.target.value)}
          className={inputClass}
          rows={2}
        />
      </Field>
      <Field label="Categoría">
        <select
          required
          value={categoriaId}
          onChange={(e) => setCategoriaId(e.target.value)}
          className={inputClass}
        >
          <option value="" disabled>
            Selecciona una categoría
          </option>
          {categorias.map((categoria) => (
            <option key={categoria.id} value={categoria.id}>
              {categoria.nombre}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Unidad de medida">
        <input
          required
          value={unidadMedida}
          onChange={(e) => setUnidadMedida(e.target.value)}
          className={inputClass}
          placeholder="unidad, caja, kg..."
        />
      </Field>
      <div className="grid grid-cols-2 gap-3">
        <Field label="Precio de compra">
          <input
            required
            type="number"
            step="0.01"
            min="0"
            value={precioCompra}
            onChange={(e) => setPrecioCompra(e.target.value)}
            className={inputClass}
          />
        </Field>
        <Field label="Precio de venta">
          <input
            required
            type="number"
            step="0.01"
            min="0"
            value={precioVenta}
            onChange={(e) => setPrecioVenta(e.target.value)}
            className={inputClass}
          />
        </Field>
      </div>
      <Field label="Stock mínimo">
        <input
          required
          type="number"
          min="0"
          value={stockMinimo}
          onChange={(e) => setStockMinimo(e.target.value)}
          className={inputClass}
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
          {enviando ? "Guardando..." : "Guardar"}
        </button>
      </div>
    </form>
  );
}
