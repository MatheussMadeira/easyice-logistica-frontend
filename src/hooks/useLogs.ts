import { useState, useEffect } from "react";
import { api } from "../services/api";
import { Toast } from "../utils/toast";
import type { TravelLog } from "../pages/Admin/Logs/columns";
import type { DiaryDetail } from "../components/DiaryDetailModal/types";

const mapLog = (log: any): TravelLog => ({
  _id: log._id,
  date: log.date,
  driverName: log.userId?.name ?? "—",
  vehiclePlate: log.vehicleId?.plate ?? "—",
  vehicleModel: log.vehicleId?.vehicleModel ?? "—",
  kmStart: log.kmStart ?? 0,
  kmEnd: log.kmEnd ?? 0,
  totalKm: log.kmEnd ? log.kmEnd - (log.kmStart ?? 0) : 0,
  amount: log.amount ?? 0,
  totalToPay: log.totalToPay ?? 0,
  dailyAllowance: log.dailyAllowance ?? 0,
  status: log.status,
  description: log.description ?? "",
});

export function useLogs() {
  const [logs, setLogs] = useState<TravelLog[]>([]);
  const [loading, setLoading] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);

  const fetchLogs = async (status?: string) => {
    setLoading(true);
    try {
      const { data } = await api.get("/expenses/diary", {
        params: status ? { status } : undefined,
      });
      setLogs(data.map(mapLog));
    } catch (err: any) {
      Toast.fire({
        icon: "error",
        title: err.response?.data?.error || "Erro ao carregar diários.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, []);
  const getDiaryDetails = async (
    diaryId: string
  ): Promise<DiaryDetail | null> => {
    setDetailLoading(true);
    try {
      const { data } = await api.get(`/expenses/diary/${diaryId}`);
      return data;
    } catch (err: any) {
      Toast.fire({
        icon: "error",
        title: err.response?.data?.error || "Erro ao carregar detalhes.",
      });
      return null;
    } finally {
      setDetailLoading(false);
    }
  };
  return { logs, loading, fetchLogs, getDiaryDetails, detailLoading };
}
