import { useCrud } from "./useCrud";
import type { Vehicle } from "../pages/Admin/Vehicles/columns";

export function useAvailableVehicles() {
  const crud = useCrud<Vehicle>("/vehicles", {
    params: { status: "DISPONIVEL" },
  });
  return { vehicles: crud.items, loading: crud.loading };
}
