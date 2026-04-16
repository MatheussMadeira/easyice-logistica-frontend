import { useState, useEffect, useCallback } from "react";
import { api } from "../services/api";
import { Toast } from "../utils/toast";

export interface FinancialReportRow {
  _id: string;
  date: string;
  driverName: string;
  vehiclePlate: string;
  vehicleModel: string;
  routeName: string;
  kmStart: number;
  kmEnd: number;
  totalKm: number;
  despesaMotorista: number;
  despesaOperacional: number;
  combustivelTotal: number;
  gasStationTypes: string[];
  manutencaoTotal: number;
  manutencaoItems: string[];
  genericaTotal: number;
  genericaCategories: string[];
  total: number;
  dailyAllowance: number; 
  daysCount: number; 
  status: "ABERTO" | "FECHADO" | "CANCELADO";
}
export function useFinancialReport() {
  const [data, setData] = useState<FinancialReportRow[]>([]);
  const [loading, setLoading] = useState(false);

  const fetch = useCallback(
    async (params?: { dateFrom?: string; dateTo?: string }) => {
      setLoading(true);
      try {
        const { data: result } = await api.get("/financial-report", { params });
        setData(result);
      } catch (err: any) {
        Toast.fire({
          icon: "error",
          title: err.response?.data?.error || "Erro ao carregar relatório.",
        });
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    fetch();
  }, [fetch]);

  return { data, loading, fetch };
}
