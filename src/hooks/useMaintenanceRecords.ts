import { useState, useEffect } from "react";
import { api } from "../services/api";
import { Toast } from "../utils/toast";
import type { MaintenanceRecord } from "../pages/Admin/Maintenances/columns";

const mapRecord = (r: any): MaintenanceRecord => ({
  _id: r._id,
  date: r.date,
  vehiclePlate: r.vehicleId?.plate ?? "—",
  vehicleModel: r.vehicleId?.vehicleModel ?? "—",
  driverName: r.userId?.name ?? "—",
  maintenanceType: r.maintenanceType,
  itemName: r.itemName || r.maintenanceItemId?.description || "—",
  km: r.km ?? 0,
  unitCost: r.unitCost ?? 0,
  quantity: r.quantity ?? 1,
  totalCost: (r.unitCost ?? 0) * (r.quantity ?? 1),
});

export function useMaintenanceRecords() {
  const [records, setRecords] = useState<MaintenanceRecord[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/expenses/maintenance");
      setRecords(data.map(mapRecord));
    } catch (err: any) {
      Toast.fire({
        icon: "error",
        title: err.response?.data?.error || "Erro ao carregar registros.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, []);
  return { records, loading };
}
