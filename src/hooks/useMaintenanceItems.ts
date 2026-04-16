import { useCrud } from "./useCrud";
import type { MaintenanceItem } from "../pages/Admin/Maintenances/columns";

export function useMaintenanceItems() {
  const crud = useCrud<MaintenanceItem>("/maintenance-items", {
    mapItem: (item: any) => ({ ...item, _id: item._id }),
  });

  const toggleItem = (id: string) => crud.toggle(id, "toggle");

  return { ...crud, toggleItem };
}
