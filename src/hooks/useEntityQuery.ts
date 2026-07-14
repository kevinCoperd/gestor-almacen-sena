import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

interface EntityQueryConfig<T, TInput> {
  queryKey: string;
  listar: () => Promise<T[]>;
  crear: (input: TInput) => Promise<T>;
  actualizar: (id: number, input: TInput) => Promise<T>;
  eliminar: (id: number) => Promise<void>;
}

export function useEntityQuery<T, TInput>({
  queryKey,
  listar,
  crear,
  actualizar,
  eliminar,
}: EntityQueryConfig<T, TInput>) {
  const queryClient = useQueryClient();
  const key = [queryKey];

  const lista = useQuery({ queryKey: key, queryFn: listar });

  const invalidar = () => queryClient.invalidateQueries({ queryKey: key });

  const mutacionCrear = useMutation({
    mutationFn: crear,
    onSuccess: invalidar,
  });

  const mutacionActualizar = useMutation({
    mutationFn: ({ id, input }: { id: number; input: TInput }) =>
      actualizar(id, input),
    onSuccess: invalidar,
  });

  const mutacionEliminar = useMutation({
    mutationFn: eliminar,
    onSuccess: invalidar,
  });

  return {
    lista,
    crear: mutacionCrear,
    actualizar: mutacionActualizar,
    eliminar: mutacionEliminar,
  };
}
