"use client";

import { FormEvent, useState } from "react";
import { Field, inputClass } from "@/components/ui/Field";
import { Categoria } from "@/types";
import { CategoriaInput } from "@/lib/services/categorias";

interface CategoriaFormProps {
  inicial?: Categoria;
  onSubmit: (input: CategoriaInput) => void;
  onCancelar: () => void;
  enviando?: boolean;
}

export function CategoriaForm({
  inicial,
  onSubmit,
  onCancelar,
  enviando,
}: CategoriaFormProps) {
  const [nombre, setNombre] = useState(inicial?.nombre ?? "");
  const [descripcion, setDescripcion] = useState(inicial?.descripcion ?? "");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit({ nombre, descripcion });
  }

  return (
    <form onSubmit={handleSubmit}>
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
          rows={3}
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
