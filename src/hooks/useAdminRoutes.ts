import { useCrud } from "./useCrud";
import type { Route } from "../pages/Admin/Routes/columns";

export function useAdminRoutes() {
  const crud = useCrud<Route>("/routes", {
    mapItem: (r: any) => ({ ...r, _id: r._id }),
  });

  const toggleRoute = (id: string) => crud.toggle(id, "toggle");

  return { ...crud, toggleRoute };
}
