import { useState, useEffect } from "react";
import { Download, Fuel, Receipt } from "lucide-react";
import { PageHeader } from "../../../components/PageHeader";
import { api } from "../../../services/api";
import { Toast } from "../../../utils/toast";
import * as S from "./styles";

interface PendingCounts {
  combustivel: number;
  despesas: number;
}

export function CobliExportPage() {
  const [counts, setCounts] = useState<PendingCounts>({
    combustivel: 0,
    despesas: 0,
  });
  const [downloading, setDownloading] = useState<string | null>(null);

  const fetchCounts = async () => {
    try {
      const { data } = await api.get("/export/counts");
      setCounts(data);
    } catch {
      Toast.fire({ icon: "error", title: "Erro ao carregar contadores." });
    }
  };

  useEffect(() => {
    fetchCounts();
  }, []);

  const handleExport = async (type: "combustivel" | "despesas") => {
    if (counts[type] === 0) {
      Toast.fire({
        icon: "info",
        title: "Nenhum registro pendente para exportar.",
      });
      return;
    }

    setDownloading(type);
    try {
      const response = await api.get(`/export/${type}`, {
        responseType: "blob",
      });

      const url = URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.download = `cobli-${type}-${new Date()
        .toISOString()
        .slice(0, 10)}.xlsx`;
      link.click();
      URL.revokeObjectURL(url);

      Toast.fire({ icon: "success", title: "Exportado com sucesso!" });
      await fetchCounts();
    } catch {
      Toast.fire({ icon: "error", title: "Erro ao exportar." });
    } finally {
      setDownloading(null);
    }
  };

  return (
    <S.Container>
      <PageHeader
        title="Exportar para Cobli"
        description="Exporte apenas registros ainda não enviados para a plataforma."
      />

      <S.InfoBanner>
        💡 Cada exportação marca os registros como enviados. A próxima
        exportação trará apenas os <strong>novos registros</strong>.
      </S.InfoBanner>

      <S.CardsGrid>
        <S.ExportCard>
          <S.CardIcon $color="#f59e0b">
            <Fuel size={28} />
          </S.CardIcon>
          <S.CardInfo>
            <h3>Combustível</h3>
            <p>Abastecimentos não exportados</p>
            <S.PendingCount $hasData={counts.combustivel > 0}>
              {counts.combustivel} registro(s) pendente(s)
            </S.PendingCount>
          </S.CardInfo>
          <S.ExportBtn
            onClick={() => handleExport("combustivel")}
            disabled={!!downloading || counts.combustivel === 0}
            $hasData={counts.combustivel > 0}
          >
            <Download size={18} />
            {downloading === "combustivel" ? "Exportando..." : "Exportar .xlsx"}
          </S.ExportBtn>
        </S.ExportCard>

        <S.ExportCard>
          <S.CardIcon $color="#8b5cf6">
            <Receipt size={28} />
          </S.CardIcon>
          <S.CardInfo>
            <h3>Despesas</h3>
            <p>Manutenção, genéricas e operacionais</p>
            <S.PendingCount $hasData={counts.despesas > 0}>
              {counts.despesas} registro(s) pendente(s)
            </S.PendingCount>
          </S.CardInfo>
          <S.ExportBtn
            onClick={() => handleExport("despesas")}
            disabled={!!downloading || counts.despesas === 0}
            $hasData={counts.despesas > 0}
          >
            <Download size={18} />
            {downloading === "despesas" ? "Exportando..." : "Exportar .xlsx"}
          </S.ExportBtn>
        </S.ExportCard>
      </S.CardsGrid>
    </S.Container>
  );
}
