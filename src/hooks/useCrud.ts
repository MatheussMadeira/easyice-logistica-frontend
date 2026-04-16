import { useState, useEffect, useCallback } from "react";
import { api } from "../services/api";
import { Toast } from "../utils/toast";

interface UseCrudOptions<T> {
  params?: Record<string, string>;
  fetchOnMount?: boolean;
  mapItem?: (item: any) => T;
}

export function useCrud<T>(endpoint: string, options: UseCrudOptions<T> = {}) {
  const { params, fetchOnMount = true, mapItem } = options;

  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);

  // ── Helpers ────────────────────────────────
  const handleError = (err: any, fallback = "Ocorreu um erro.") => {
    Toast.fire({
      icon: "error",
      title: err.response?.data?.error || fallback,
    });
    throw err;
  };

  // ── Operações ──────────────────────────────

  const fetchAll = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get(endpoint, { params });
      setItems(mapItem ? data.map(mapItem) : data);
    } catch (err) {
      handleError(err, "Erro ao carregar dados.");
    } finally {
      setLoading(false);
    }
  }, [endpoint, JSON.stringify(params)]);

  const create = async (payload: object) => {
    try {
      const { data } = await api.post(endpoint, payload);
      Toast.fire({ icon: "success", title: "Criado com sucesso!" });
      await fetchAll();
      return data;
    } catch (err) {
      handleError(err, "Erro ao criar.");
    }
  };

  const update = async (id: string, payload: object) => {
    try {
      const { data } = await api.put(`${endpoint}/${id}`, payload);
      Toast.fire({ icon: "success", title: "Atualizado com sucesso!" });
      await fetchAll();
      return data;
    } catch (err) {
      handleError(err, "Erro ao atualizar.");
    }
  };

  const toggle = async (id: string, action = "toggle") => {
    try {
      await api.patch(`${endpoint}/${id}/${action}`);
      await fetchAll();
    } catch (err) {
      handleError(err, "Erro ao alterar status.");
    }
  };

  useEffect(() => {
    if (fetchOnMount) fetchAll();
  }, [fetchAll]);

  return { items, loading, fetchAll, create, update, toggle };
}
