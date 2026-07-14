"use client";

import { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable } from "@/components/ui/DataTable";
import { Modal } from "@/components/ui/Modal";
import { UsuarioForm } from "@/components/usuarios/UsuarioForm";
import { useEntityQuery } from "@/hooks/useEntityQuery";
import { useAuth } from "@/context/AuthContext";
import {
  actualizarUsuario,
  crearUsuario,
  eliminarUsuario,
  listarUsuarios,
  UsuarioInput,
} from "@/lib/services/usuarios";
import { Usuario } from "@/types";

export default function UsuariosPage() {
  const { usuario: usuarioActual } = useAuth();
  const esAdmin = usuarioActual?.rol === "ADMIN";

  const { lista, crear, actualizar, eliminar } = useEntityQuery<
    Usuario,
    UsuarioInput
  >({
    queryKey: "usuarios",
    listar: listarUsuarios,
    crear: crearUsuario,
    actualizar: actualizarUsuario,
    eliminar: eliminarUsuario,
  });

  const [modalAbierto, setModalAbierto] = useState(false);
  const [editando, setEditando] = useState<Usuario | null>(null);

  function abrirNuevo() {
    setEditando(null);
    setModalAbierto(true);
  }

  function abrirEdicion(usuario: Usuario) {
    setEditando(usuario);
    setModalAbierto(true);
  }

  function handleSubmit(input: UsuarioInput) {
    if (editando) {
      actualizar.mutate(
        { id: editando.id, input },
        { onSuccess: () => setModalAbierto(false) }
      );
    } else {
      crear.mutate(input, { onSuccess: () => setModalAbierto(false) });
    }
  }

  function handleEliminar(usuario: Usuario) {
    if (confirm(`¿Eliminar el usuario "${usuario.nombre}"?`)) {
      eliminar.mutate(usuario.id);
    }
  }

  if (!esAdmin) {
    return (
      <div>
        <PageHeader
          titulo="Usuarios"
          descripcion="Administradores y almacenistas del sistema"
        />
        <p className="text-sm text-gray-500">
          Solo un administrador puede gestionar usuarios.
        </p>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        titulo="Usuarios"
        descripcion="Administradores y almacenistas del sistema"
        accion={
          <button
            onClick={abrirNuevo}
            className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
          >
            Nuevo usuario
          </button>
        }
      />
      <DataTable
        columnas={["Nombre", "Email", "Rol", ""]}
        datos={lista.data ?? []}
        cargando={lista.isLoading}
        error={lista.isError}
        renderFila={(usuario) => (
          <tr key={usuario.id}>
            <td className="px-4 py-3 font-medium text-gray-900">
              {usuario.nombre}
            </td>
            <td className="px-4 py-3 text-gray-500">{usuario.email}</td>
            <td className="px-4 py-3 text-gray-500">{usuario.rol}</td>
            <td className="px-4 py-3 text-right">
              <button
                onClick={() => abrirEdicion(usuario)}
                className="mr-3 text-sm font-medium text-gray-700 hover:underline"
              >
                Editar
              </button>
              <button
                onClick={() => handleEliminar(usuario)}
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
        titulo={editando ? "Editar usuario" : "Nuevo usuario"}
      >
        <UsuarioForm
          inicial={editando ?? undefined}
          onSubmit={handleSubmit}
          onCancelar={() => setModalAbierto(false)}
          enviando={crear.isPending || actualizar.isPending}
        />
      </Modal>
    </div>
  );
}
