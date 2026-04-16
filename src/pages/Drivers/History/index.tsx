import { useState, useMemo } from "react";
import {
  FileText,
  MapPin,
  Truck,
  Search,
  CheckCircle,
  XCircle,
} from "lucide-react";
import { PageHeader } from "../../../components/PageHeader";
import { DiaryDetailModal } from "../../../components/DiaryDetailModal";
import type { DiaryDetail } from "../../../components/DiaryDetailModal/types";
import { useHistory } from "../../../hooks/useHistory";
import { renderCurrency, renderKm } from "../../../utils/columnRenderers";
import { api } from "../../../services/api";
import { Toast } from "../../../utils/toast";
import * as Layout from "../../../styles/pageLayout";
import * as S from "./styles";

export function DriverHistory() {
  const { diaries, loading } = useHistory();

  const [search, setSearch] = useState("");
  const [detailOpen, setDetailOpen] = useState(false);
  const [selectedDetail, setSelectedDetail] = useState<DiaryDetail | null>(
    null
  );
  const [detailLoading, setDetailLoading] = useState(false);

  // ── Stats ───────────────────────────────────────────
  const stats = useMemo(
    () => ({
      total: diaries.length,
      completed: diaries.filter((d) => d.status === "FECHADO").length,
      cancelled: diaries.filter((d) => d.status === "CANCELADO").length,
      totalKm: diaries.reduce(
        (acc, d) => acc + ((d.kmEnd ?? d.kmStart) - d.kmStart),
        0
      ),
      totalCost: diaries.reduce(
        (acc, d) => acc + (d.totalToPay || d.amount || 0),
        0
      ),
    }),
    [diaries]
  );

  // ── Filtro ──────────────────────────────────────────
  const filtered = useMemo(
    () =>
      diaries.filter(
        (d) =>
          d.vehicleId?.plate?.toLowerCase().includes(search.toLowerCase()) ||
          d.routeId?.name?.toLowerCase().includes(search.toLowerCase())
      ),
    [search, diaries]
  );

  // ── Detalhe ─────────────────────────────────────────
  const handleViewDetail = async (diaryId: string) => {
    setDetailOpen(true);
    setDetailLoading(true);
    try {
      const { data } = await api.get(`/expenses/diary/${diaryId}`);
      setSelectedDetail(data);
    } catch {
      Toast.fire({ icon: "error", title: "Erro ao carregar detalhes." });
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <S.Container>
      <PageHeader
        title="Histórico de Viagens"
        description="Visualize suas viagens anteriores e despesas registradas."
      />

      {/* ── Stats ── */}
      <Layout.StatsRow>
        <Layout.StatCard>
          <span>Total Viagens</span>
          <strong>{stats.total}</strong>
        </Layout.StatCard>
        <Layout.StatCard>
          <span>Concluídas</span>
          <strong style={{ color: "#10b981" }}>{stats.completed}</strong>
        </Layout.StatCard>
        <Layout.StatCard>
          <span>Canceladas</span>
          <strong style={{ color: "#ef4444" }}>{stats.cancelled}</strong>
        </Layout.StatCard>
        <Layout.StatCard>
          <span>KM Total</span>
          <strong>{renderKm(stats.totalKm)}</strong>
        </Layout.StatCard>
      </Layout.StatsRow>

      {/* ── Search ── */}
      <Layout.SearchInput>
        <Search size={18} />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por placa ou rota..."
        />
      </Layout.SearchInput>

      {/* ── Lista ── */}
      {loading ? (
        <S.EmptyState>
          <p>Carregando...</p>
        </S.EmptyState>
      ) : filtered.length === 0 ? (
        <S.EmptyState>
          <FileText size={48} strokeWidth={1.5} />
          <h3>Nenhuma viagem encontrada</h3>
          <p>Suas viagens finalizadas aparecerão aqui.</p>
        </S.EmptyState>
      ) : (
        <S.DiaryList>
          {filtered.map((diary) => {
            const isCancelled = diary.status === "CANCELADO";
            const color = isCancelled ? "#ef4444" : "#10b981";
            const Icon = isCancelled ? XCircle : CheckCircle;
            const kmDiff = (diary.kmEnd ?? diary.kmStart) - diary.kmStart;

            return (
              <S.DiaryCard
                key={diary._id}
                onClick={() => handleViewDetail(diary._id)}
              >
                <S.DiaryCardLeft>
                  <S.IconBox $color={color}>
                    <Icon size={20} />
                  </S.IconBox>
                  <S.DiaryCardInfo>
                    <strong>
                      {diary.vehicleId?.plate} — {diary.vehicleId?.vehicleModel}
                    </strong>
                    <span>
                      <MapPin size={12} />
                      {diary.routeId?.name ?? "Rota não informada"}
                    </span>
                    <span>
                      <Truck size={12} />
                      {new Date(diary.date).toLocaleDateString("pt-BR")}
                      {diary.kmEnd && ` • ${renderKm(kmDiff)} percorridos`}
                    </span>
                  </S.DiaryCardInfo>
                </S.DiaryCardLeft>

                <S.DiaryCardRight>
                  <strong>
                    {isCancelled
                      ? "—"
                      : renderCurrency(diary.totalToPay || diary.amount || 0)}
                  </strong>
                  <span style={{ color }}>
                    {isCancelled ? "Cancelada" : "Concluída"}
                  </span>
                </S.DiaryCardRight>
              </S.DiaryCard>
            );
          })}
        </S.DiaryList>
      )}

      {/* ── Modal de detalhes ── */}
      <DiaryDetailModal
        isOpen={detailOpen}
        onClose={() => {
          setDetailOpen(false);
          setSelectedDetail(null);
        }}
        detail={selectedDetail}
        loading={detailLoading}
      />
    </S.Container>
  );
}
