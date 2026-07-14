"use client";

import { FormEvent, useState } from "react";
import { Field, inputClass } from "@/components/ui/Field";
import { Proveedor } from "@/types";
import { ProveedorInput } from "@/lib/services/proveedores";

interface ProveedorFormProps {
  inicial?: Proveedor;
  onSubmit: (input: ProveedorInput) => void;
  onCancelar: () => void;
  enviando?: boolean;
}

export function ProveedorForm({
  inicial,
  onSubmit,
  onCancelar,
  enviando,
}: ProveedorFormProps) {
  const [nombre, setNombre] = useState(inicial?.nombre ?? "");
  const [documento, setDocumento] = useState(inicial?.documento ?? "");
  const [telefono, setTelefono] = useState(inicial?.telefono ?? "");
  const [email, setEmail] = useState(inicial?.email ?? "");
  const [direccion, setDireccion] = useState(inicial?.direccion ?? "");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit({ nombre, documento, telefono, email, direccion });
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
      <Field label="Documento / NIT">
        <input
          required
          value={documento}
          onChange={(e) => setDocumento(e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Teléfono">
        <input
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Email">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Dirección">
        <input
          value={direccion}
          onChange={(e) => setDireccion(e.target.value)}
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
