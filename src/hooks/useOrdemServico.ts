// hooks/useOrdemServico.ts
import { useState, useCallback } from "react";
import { useCrud } from "./useCrud";
import { api } from "../services/api";
import { Toast } from "../utils/toast";

export interface OrdemServico {
  _id: string;
  numeroOS: number;
  tipo: "CORRETIVA" | "PREVENTIVA";
  veiculo: { _id: string; plate: string; vehicleModel: string };
  solicitante: { _id: string; name: string };
  executor: { _id: string; name: string } | null;
  prioridade: "NORMAL" | "ALTA" | "EMERGENCIA";
  situacao: "EM_ABERTO" | "EM_PROCESSO" | "CONCLUIDO";
  descricao: string;
  arquivo?: string;
  valorPecas: number;
  valorMaoDeObra: number;
  observacoes?: string;
  dataPrevista?: string;
  dataAbertura: string;
  dataFechamento?: string;
  pecasUtilizadas?: string;
}

export function useOrdemServico() {
  const crud = useCrud<OrdemServico>("/os", {
    mapItem: (item: any) => ({ ...item, id: item._id }),
  });

  const [concluding, setConcluding] = useState(false);

  // Upload de foto/vídeo
  const uploadArquivo = useCallback(async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    const { data } = await api.post("/storage/upload", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data.url;
  }, []);

  // Criar OS (com upload opcional)
  const createOS = useCallback(
    async (payload: {
      tipo: string;
      veiculoId: string;
      prioridade: string;
      descricao: string;
      arquivo?: File | null;
      executorId: string | null;
      dataPrevista?: string;
      observacoes?: string;
    }) => {
      try {
        let arquivoUrl: string | undefined;
        if (payload.arquivo instanceof File) {
          arquivoUrl = await uploadArquivo(payload.arquivo);
        }

        await api.post("/os", {
          tipo: payload.tipo,
          veiculoId: payload.veiculoId,
          prioridade: payload.prioridade,
          descricao: payload.descricao,
          arquivo: arquivoUrl,
          executorId: payload.executorId,
          dataPrevista: payload.dataPrevista,
          observacoes: payload.observacoes,
        });

        Toast.fire({ icon: "success", title: "OS aberta com sucesso!" });
        await crud.fetchAll();
      } catch (err: any) {
        Toast.fire({
          icon: "error",
          title: err.response?.data?.error || "Erro ao abrir OS.",
        });
      }
    },
    [crud.fetchAll, uploadArquivo]
  );
  const conclude = useCallback(
    async (
      id: string,
      data: {
        valorPecas?: number;
        valorMaoDeObra?: number;
        observacoes?: string;
        pecasUtilizadas?: string;
        dataFechamento?: string;
      }
    ) => {
      setConcluding(true);
      try {
        await api.patch(`/os/${id}/conclude`, data);
        Toast.fire({ icon: "success", title: "OS concluída!" });
        await crud.fetchAll();
      } catch (err: any) {
        Toast.fire({
          icon: "error",
          title: err.response?.data?.error || "Erro.",
        });
      } finally {
        setConcluding(false);
      }
    },
    [crud.fetchAll]
  );
  const remove = useCallback(
    async (id: string) => {
      try {
        await api.delete(`/os/${id}`);
        Toast.fire({ icon: "success", title: "OS removida!" });
        await crud.fetchAll();
      } catch (err: any) {
        Toast.fire({
          icon: "error",
          title: err.response?.data?.error || "Erro.",
        });
      }
    },
    [crud.fetchAll]
  );
  return {
    ...crud,
    createOS,
    conclude,
    concluding,
    uploadArquivo,
    remove,
  };
}
