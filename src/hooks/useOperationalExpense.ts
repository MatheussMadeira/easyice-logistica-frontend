import { useCrud } from "./useCrud";
import type { OperationalExpense } from "../pages/Admin/OperationalExpense/columns";

const mapOperationalExpense = (item: any): OperationalExpense => ({
  ...item,
  id: item._id,
});

export function useOperationalExpenses() {
  const crud = useCrud<OperationalExpense>("/operational-expenses", {
    mapItem: mapOperationalExpense,
  });

  const disable = (id: string) => crud.toggle(id, "disable");

  return { ...crud, disable };
}
