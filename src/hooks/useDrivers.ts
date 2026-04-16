import { useCrud } from "./useCrud";
import type { Driver } from "../pages/Admin/Drivers/columns";

export function useDrivers() {
  const crud = useCrud<Driver>("/users", {
    mapItem: (d: any) => ({ ...d, id: d._id }),
  });

  const toggleActive = (id: string) => crud.toggle(id, "toggle");
  return { ...crud, toggleActive };
}
