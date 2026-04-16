import { useState, useEffect } from "react";
import { api } from "../services/api";
import { Toast } from "../utils/toast";

export interface DiaryHistoryItem {
  _id: string;
  date: string;
  vehicleId: { plate: string; vehicleModel: string };
  routeId: { name: string };
  kmStart: number;
  kmEnd?: number;
  status: "FECHADO" | "CANCELADO";
  totalToPay: number;
  amount: number;
  description?: string;
}

export function useHistory() {
  const [diaries, setDiaries] = useState<DiaryHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      setLoading(true);
      try {
        const [fechados, cancelados] = await Promise.all([
          api.get("/expenses/diary", { params: { status: "FECHADO" } }),
          api.get("/expenses/diary", { params: { status: "CANCELADO" } }),
        ]);

        const all = [...fechados.data, ...cancelados.data].sort(
          (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
        );

        setDiaries(all);
      } catch (err: any) {
        Toast.fire({ icon: "error", title: "Erro ao carregar histórico." });
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return { diaries, loading };
}
