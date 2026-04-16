import { useCrud } from "./useCrud";

export function useExecutors() {
  const crud = useCrud<{ _id: string; name: string }>("/users/executors");
  return { executors: crud.items, loading: crud.loading };
}
