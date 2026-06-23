import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
} from "react";
import type { ReactNode } from "react";
import { api } from "../services/api";
import { useAuth } from "./AuthContext";
import { useRef } from "react";

interface DashboardStats {
  cnhAlerts: Array<{
    name: string;
    cnhExpiry: Date;
    daysLeft: number;
  }>;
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

interface NotificationContextData {
  stats: DashboardStats | null;
  loading: boolean;
  openDiaries: number;
  cnhCount: number;
  maintenance: number;
  maintenanceVehicles: Array<{
    plate: string;
    currentKm: number;
    nextMaintenanceKm: number;
  }>;
  refetch: () => void;
}

const NotificationContext = createContext<NotificationContextData>(
  {} as NotificationContextData
);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const { signed, user } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(false);
  const eventSourceRef = useRef<EventSource | null>(null);

  const fetchStats = useCallback(async () => {
    if (!signed) return;
    setLoading(true);
    try {
      const { data } = await api.get("/dashboard");
      setStats(data);
    } catch {
    } finally {
      setLoading(false);
    }
  }, [signed]);

  useEffect(() => {
    if (!signed) return;
    fetchStats();
    const token = localStorage.getItem("@EasyIce:token");
    const base = api.defaults.baseURL ?? "http://localhost:3333/api";
    const url = `${base}/dashboard/stream?token=${token}`;

    const es = new EventSource(url);
    eventSourceRef.current = es;
    es.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === "REFRESH") {
          fetchStats();
        } else {
          setStats(data);
        }
      } catch {}
    };

    es.onerror = () => {
      es.close();
      eventSourceRef.current = null;
    };
  }, [signed]);

  useEffect(() => {
    fetchStats();
    const interval = setInterval(fetchStats, 60 * 1000);
    const handleFocus = () => fetchStats();
    window.addEventListener("focus", handleFocus);

    return () => {
      clearInterval(interval);
      window.removeEventListener("focus", handleFocus);
    };
  }, [fetchStats]);

  const openDiaries = user?.notificationPreferences?.newLogAlert
    ? stats?.kpis?.driversOnTrip ?? 0
    : 0;

  const maintenance = user?.notificationPreferences?.maintenanceAlert
    ? stats?.maintenanceAlerts?.length ?? 0
    : 0;

  const cnhCount = user?.notificationPreferences?.maintenanceAlert
    ? stats?.cnhAlerts?.length ?? 0
    : 0;
  const maintenanceVehicles = stats?.maintenanceAlerts ?? [];

  return (
    <NotificationContext.Provider
      value={{
        stats,
        loading,
        openDiaries,
        maintenance,
        cnhCount,
        maintenanceVehicles,
        refetch: fetchStats,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationContext);
}
