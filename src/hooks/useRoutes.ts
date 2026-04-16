// hooks/useRoutes.ts
import { useCrud } from "./useCrud";

export interface Route {
  _id: string;
  name: string;
  active: boolean;
}

export function useRoutes() {
  const crud = useCrud<Route>("/routes");
  return { routes: crud.items, loading: crud.loading };
}
