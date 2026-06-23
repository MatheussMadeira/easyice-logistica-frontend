import { useState, useEffect } from "react";
import { api } from "../services/api";
import { Toast } from "../utils/toast";

export function useDiary() {
  const [activeDiary, setActiveDiary] = useState<any | null>(null);
  const [expenses, setExpenses] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchActiveDiary = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/expenses/diary", {
        params: { status: "ABERTO" },
      });
      const diary = data[0] ?? null;
      setActiveDiary(diary);
      if (diary) {
        const { data: detail } = await api.get(`/expenses/diary/${diary._id}`);
        setExpenses(detail.expenses ?? []);
      } else {
        setExpenses([]);
      }
    } catch {
      Toast.fire({ icon: "error", title: "Erro ao verificar diário ativo." });
    } finally {
      setLoading(false);
    }
  };

  const loadDiary = async (diaryId: string) => {
    setLoading(true);
    try {
      const { data } = await api.get(`/expenses/diary/${diaryId}`);
      setActiveDiary(data.diary);
      setExpenses(data.expenses ?? []);
    } catch {
      Toast.fire({ icon: "error", title: "Erro ao carregar diário." });
    } finally {
      setLoading(false);
    }
  };

  const uploadReceipt = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    const { data } = await api.post("/storage/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data.url;
  };

  useEffect(() => {
    fetchActiveDiary();
  }, []);

  const openDiary = async (data: object) => {
    setSubmitting(true);
    try {
      await api.post("/expenses/diary", data);
      Toast.fire({ icon: "success", title: "Viagem iniciada!" });
      await fetchActiveDiary();
    } catch (err: any) {
      Toast.fire({
        icon: "error",
        title: err.response?.data?.error || "Erro ao abrir diário.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const addExpense = async (diaryId: string, expenseData: object) => {
    setSubmitting(true);
    try {
      await api.post(`/expenses/diary/${diaryId}/expense`, expenseData);
      Toast.fire({ icon: "success", title: "Despesa registrada!" });
      await loadDiary(diaryId);
    } catch (err: any) {
      Toast.fire({
        icon: "error",
        title: err.response?.data?.error || "Erro.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const closeDiary = async (
    diaryId: string,
    kmEnd: number,
    closingDriverId?: string,
    horimetroEnd?: number
  ) => {
    setSubmitting(true);
    try {
      await api.patch(`/expenses/diary/${diaryId}/close`, {
        kmEnd,
        date: new Date(),
        ...(closingDriverId && { closingDriverId }),
        ...(horimetroEnd !== undefined && { horimetroEnd }), 
      });
      Toast.fire({ icon: "success", title: "Viagem finalizada!" });
      setActiveDiary(null);
      setExpenses([]);
    } catch (err: any) {
      Toast.fire({
        icon: "error",
        title: err.response?.data?.error || "Erro.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const cancelDiary = async (diaryId: string) => {
    setSubmitting(true);
    try {
      await api.patch(`/expenses/diary/${diaryId}/cancel`);
      Toast.fire({ icon: "success", title: "Viagem cancelada." });
      setActiveDiary(null);
      setExpenses([]);
    } catch (err: any) {
      Toast.fire({
        icon: "error",
        title: err.response?.data?.error || "Erro.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const removeExpense = async (diaryId: string, expenseId: string) => {
    setSubmitting(true);
    try {
      await api.delete(`/expenses/diary/${diaryId}/expense/${expenseId}`);
      Toast.fire({ icon: "success", title: "Despesa removida." });
      await loadDiary(diaryId);
    } catch {
      Toast.fire({ icon: "error", title: "Erro ao remover despesa." });
    } finally {
      setSubmitting(false);
    }
  };

  return {
    activeDiary,
    expenses,
    loading,
    submitting,
    clearDiary: () => {
      setActiveDiary(null);
      setExpenses([]);
    },
    loadDiary,
    uploadReceipt,
    openDiary,
    addExpense,
    closeDiary,
    cancelDiary,
    removeExpense,
    refetch: fetchActiveDiary,
  };
}
