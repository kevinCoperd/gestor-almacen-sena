"use client";

import { FormEvent, useState } from "react";
import { Field, inputClass } from "@/components/ui/Field";
import { Rol, Usuario } from "@/types";
import { UsuarioInput } from "@/lib/services/usuarios";

interface UsuarioFormProps {
  inicial?: Usuario;
  onSubmit: (input: UsuarioInput) => void;
  onCancelar: () => void;
  enviando?: boolean;
}

export function UsuarioForm({
  inicial,
  onSubmit,
  onCancelar,
  enviando,
}: UsuarioFormProps) {
  const [nombre, setNombre] = useState(inicial?.nombre ?? "");
  const [email, setEmail] = useState(inicial?.email ?? "");
  const [password, setPassword] = useState("");
  const [rol, setRol] = useState<Rol>(inicial?.rol ?? "ALMACENISTA");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    onSubmit({
      nombre,
      email,
      rol,
      ...(password ? { password } : {}),
    });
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
      <Field label="Email">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label={inicial ? "Nueva contraseña (opcional)" : "Contraseña"}>
        <input
          type="password"
          required={!inicial}
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className={inputClass}
        />
      </Field>
      <Field label="Rol">
        <select
          value={rol}
          onChange={(e) => setRol(e.target.value as Rol)}
          className={inputClass}
        >
          <option value="ALMACENISTA">Almacenista</option>
          <option value="ADMIN">Administrador</option>
        </select>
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
