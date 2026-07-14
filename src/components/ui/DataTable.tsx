import { ReactNode } from "react";

interface DataTableProps<T> {
  columnas: string[];
  datos: T[];
  renderFila: (item: T) => ReactNode;
  cargando?: boolean;
  error?: boolean;
  vacio?: string;
}

export function DataTable<T>({
  columnas,
  datos,
  renderFila,
  cargando,
  error,
  vacio = "Sin registros aún",
}: DataTableProps<T>) {
  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 bg-white">
      <table className="w-full text-sm">
        <thead className="bg-gray-50 text-left text-xs font-medium uppercase text-gray-500">
          <tr>
            {columnas.map((columna) => (
              <th key={columna} className="px-4 py-3">
                {columna}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {cargando && (
            <tr>
              <td
                colSpan={columnas.length}
                className="px-4 py-8 text-center text-gray-400"
              >
                Cargando...
              </td>
            </tr>
          )}
          {!cargando && error && (
            <tr>
              <td
                colSpan={columnas.length}
                className="px-4 py-8 text-center text-red-500"
              >
                No fue posible cargar los datos
              </td>
            </tr>
          )}
          {!cargando && !error && datos.length === 0 && (
            <tr>
              <td
                colSpan={columnas.length}
                className="px-4 py-8 text-center text-gray-400"
              >
                {vacio}
              </td>
            </tr>
          )}
          {!cargando && !error && datos.map((item) => renderFila(item))}
        </tbody>
      </table>
    </div>
  );
}
