import { useCrud } from "./useCrud";
import type { Vehicle } from "../pages/Admin/Vehicles/columns";

const mapVehicle = (v: any): Vehicle => ({ ...v, id: v._id });

export function useVehicles() {
  const crud = useCrud<Vehicle>("/vehicles", { mapItem: mapVehicle });

  const disable = (id: string) => crud.toggle(id, "disable");

  return { ...crud, disable };
}
