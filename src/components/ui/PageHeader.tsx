interface PageHeaderProps {
  titulo: string;
  descripcion?: string;
  accion?: React.ReactNode;
}

export function PageHeader({ titulo, descripcion, accion }: PageHeaderProps) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">{titulo}</h1>
        {descripcion && (
          <p className="mt-1 text-sm text-gray-500">{descripcion}</p>
        )}
      </div>
      {accion}
    </div>
  );
}
