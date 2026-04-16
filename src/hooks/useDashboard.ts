import { useState, useEffect } from "react";
import { api } from "../services/api";
import { Toast } from "../utils/toast";

interface DashboardStats {
  kpis: {
    driversOnTrip: number;
    totalDrivers: number;
    availableVehicles: number;
    vehiclesInMaintenance: number;
    monthlyOperationalCost: number;
  };
  maintenanceAlerts: Array<{
    plate: string;
    currentKm: number;
    nextMaintenanceKm: number;
  }>;
  costEvolution: Array<{ dia: string; custo: number }>;
  expensesByCategory: Array<{ categoria: string; valor: number }>;
}

export function useDashboard() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchStats = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/dashboard");
      setStats(data);
    } catch (err: any) {
      Toast.fire({
        icon: "error",
        title: "Erro ao carregar dados do dashboard.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return { stats, loading, refetch: fetchStats };
}
