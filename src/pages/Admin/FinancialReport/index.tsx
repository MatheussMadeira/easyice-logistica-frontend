import { useState, useRef, useMemo } from "react";
import { useVirtualizer } from "@tanstack/react-virtual";
import { SlidersHorizontal, X } from "lucide-react";
import { PageHeader } from "../../../components/PageHeader";
import { AdvancedFilter } from "../../../components/AdvancedFilter";
import { useFinancialReport } from "../../../hooks/useFinancialReport";
import {
  createBadgeRenderer,
  renderCurrency,
  renderKm,
} from "../../../utils/columnRenderers";
import type { FilterValues } from "../../../components/AdvancedFilter/types";
import { FINANCIAL_COLS, calcColWidths, ROW_HEIGHT } from "./columns";
import { buildFilterGroups } from "./filters";
import * as S from "./styles";

const statusBadge = createBadgeRenderer<"ABERTO" | "FECHADO" | "CANCELADO">({
  ABERTO: {
    label: "Aberto",
    bgColor: "rgba(59,130,246,0.1)",
    textColor: "#3b82f6",
  },
  FECHADO: {
    label: "Fechado",
    bgColor: "rgba(16,185,129,0.1)",
    textColor: "#10b981",
  },
  CANCELADO: {
    label: "Cancelado",
    bgColor: "rgba(239,68,68,0.1)",
    textColor: "#ef4444",
  },
});
const gasStationBadge = createBadgeRenderer<"CONVENIADO" | "ESTRADA">({
  CONVENIADO: {
    label: "🏪 Conveniado",
    bgColor: "rgba(16,185,129,0.1)",
    textColor: "#10b981",
  },
  ESTRADA: {
    label: "🛣️ Estrada",
    bgColor: "rgba(245,158,11,0.1)",
    textColor: "#f59e0b",
  },
});

const CATEGORY_LABELS: Record<string, string> = {
  ALIMENTACAO: "Alimentação",
  HOSPEDAGEM: "Hospedagem",
  OUTROS: "Outros",
};
export function FinancialReportPage() {
  const { data, loading } = useFinancialReport();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filterValues, setFilterValues] = useState<FilterValues>({});
  const [search, setSearch] = useState("");
  const parentRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  // ── Filter groups (estáticos + dinâmicos) ───────────
  const filterGroups = useMemo(() => buildFilterGroups(data), [data]);

  // ── Filtragem client-side ────────────────────────────
  const filtered = useMemo(() => {
    let rows = [...data];
    const { periodo, status, driverName, vehicle, route, gasStation } =
      filterValues;

    if (periodo?.from)
      rows = rows.filter((r) => new Date(r.date) >= new Date(periodo.from));
    if (periodo?.to)
      rows = rows.filter((r) => new Date(r.date) <= new Date(periodo.to));
    if (status?.length) rows = rows.filter((r) => status.includes(r.status));
    if (driverName?.length)
      rows = rows.filter((r) => driverName.includes(r.driverName));
    if (vehicle?.length)
      rows = rows.filter((r) => vehicle.includes(r.vehiclePlate));
    if (route?.length) rows = rows.filter((r) => route.includes(r.routeName));
    if (gasStation?.length)
      rows = rows.filter((r) =>
        r.gasStationTypes.some((t) => gasStation.includes(t))
      );
    if (search) {
      const s = search.toLowerCase();
      rows = rows.filter(
        (r) =>
          r.driverName.toLowerCase().includes(s) ||
          r.vehiclePlate.toLowerCase().includes(s) ||
          r.routeName.toLowerCase().includes(s)
      );
    }
    return rows;
  }, [data, filterValues, search]);
  const cols = useMemo(() => calcColWidths(FINANCIAL_COLS, data), [data]);
  const colByKey = useMemo(
    () => Object.fromEntries(cols.map((c) => [c.key, c])),
    [cols]
  );
  const summary = useMemo(
    () => ({
      count: filtered.length,
      despesaMotorista: filtered.reduce((a, r) => a + r.despesaMotorista, 0),
      despesaOperacional: filtered.reduce(
        (a, r) => a + r.despesaOperacional,
        0
      ),
      total: filtered.reduce((a, r) => a + r.total, 0),
    }),
    [filtered]
  );

  const syncHeaderScroll = (e: React.UIEvent<HTMLDivElement>) => {
    if (headerRef.current) {
      headerRef.current.scrollLeft = e.currentTarget.scrollLeft;
    }
  };

  const virtualizer = useVirtualizer({
    count: filtered.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => ROW_HEIGHT,
    overscan: 12,
  });

  const activeCount = Object.values(filterValues).filter((v) => {
    if (!v) return false;
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === "object") return v?.from || v?.to;
    return false;
  }).length;

  const handleClear = () => {
    setFilterValues({});
    setSearch("");
  };

  // ── Render ───────────────────────────────────────────
  return (
    <S.Container>
      <S.HeaderActions>
        <PageHeader
          title="Relatório Financeiro"
          description="Acompanhe despesas por diário, motorista, veículo e rota."
        />
        <S.FilterBtn onClick={() => setIsFilterOpen(true)}>
          <SlidersHorizontal size={18} />
          Filtros
          {activeCount > 0 && <S.Badge>{activeCount}</S.Badge>}
        </S.FilterBtn>
      </S.HeaderActions>

      {activeCount > 0 && (
        <S.ActiveBar>
          <span>{activeCount} filtro(s) ativo(s)</span>
          <button onClick={handleClear}>
            <X size={13} /> Limpar tudo
          </button>
        </S.ActiveBar>
      )}

      <S.ContentBox>
        <S.THeadOuter ref={headerRef}>
          <S.THead>
            {cols.map((c) => (
              <S.Th key={c.key} $w={c.width}>
                {c.label}
              </S.Th>
            ))}
          </S.THead>
        </S.THeadOuter>

        <S.ScrollBody ref={parentRef} onScroll={syncHeaderScroll}>
          {loading ? (
            <S.Empty>Carregando dados...</S.Empty>
          ) : filtered.length === 0 ? (
            <S.Empty>Nenhum registro encontrado.</S.Empty>
          ) : (
            <div
              style={{
                height: virtualizer.getTotalSize(),
                position: "relative",
              }}
            >
              {virtualizer.getVirtualItems().map((vRow) => {
                const r = filtered[vRow.index];
                return (
                  <S.TR
                    key={r._id}
                    style={{ transform: `translateY(${vRow.start}px)` }}
                  >
                    <S.Td $w={colByKey["date"].width}>
                      {new Date(r.date).toLocaleDateString("pt-BR")}
                    </S.Td>
                    <S.Td $w={colByKey["driverName"].width}>
                      {r.driverName}
                    </S.Td>
                    <S.Td $w={colByKey["vehicle"].width}>
                      {r.vehiclePlate} — {r.vehicleModel}
                    </S.Td>
                    <S.Td $w={colByKey["routeName"].width}>{r.routeName}</S.Td>
                    <S.Td $w={colByKey["totalKm"].width}>
                      {r.status === "ABERTO" ? (
                        <span style={{ color: "#3b82f6", fontSize: "12px" }}>
                          Em andamento
                        </span>
                      ) : (
                        renderKm(r.totalKm)
                      )}
                    </S.Td>

                    <S.TdStack $w={colByKey["combustivel"].width}>
                      <span className="amount">
                        {renderCurrency(r.combustivelTotal)}
                      </span>
                      <span className="detail">
                        {r.gasStationTypes.length > 0
                          ? r.gasStationTypes.map((t) =>
                              gasStationBadge(t as any)
                            )
                          : "—"}
                      </span>
                    </S.TdStack>

                    <S.TdStack $w={colByKey["manutencao"].width}>
                      <span className="amount">
                        {renderCurrency(r.manutencaoTotal)}
                      </span>
                      <span className="detail">
                        {r.manutencaoItems.length > 0
                          ? r.manutencaoItems.join(", ")
                          : "—"}
                      </span>
                    </S.TdStack>

                    <S.TdStack $w={colByKey["generica"].width}>
                      <span className="amount">
                        {renderCurrency(r.genericaTotal)}
                      </span>
                      <span className="detail">
                        {r.genericaCategories.length > 0
                          ? r.genericaCategories
                              .map((c) => CATEGORY_LABELS[c] ?? c)
                              .join(", ")
                          : "—"}
                      </span>
                    </S.TdStack>

                    <S.TdStack $w={colByKey["dailyAllowance"].width}>
                      <span className="amount">
                        {renderCurrency(r.dailyAllowance)}
                      </span>
                      <span className="detail">
                        {r.daysCount === 0
                          ? "Mesmo dia"
                          : `${r.daysCount} diária${
                              r.daysCount > 1 ? "s" : ""
                            }`}
                      </span>
                    </S.TdStack>

                    <S.Td $w={colByKey["despesaMotorista"].width}>
                      {renderCurrency(r.despesaMotorista)}
                    </S.Td>
                    <S.Td $w={colByKey["despesaOperacional"].width}>
                      {renderCurrency(r.despesaOperacional)}
                    </S.Td>
                    <S.Td
                      $w={colByKey["total"].width}
                      style={{ fontWeight: 600 }}
                    >
                      {renderCurrency(r.total)}
                    </S.Td>
                    <S.Td $w={colByKey["status"].width}>
                      {statusBadge(r.status)}
                    </S.Td>
                  </S.TR>
                );
              })}
            </div>
          )}
        </S.ScrollBody>

        <S.SummaryRow>
          <S.SummaryItem>
            <span>Registros</span>
            <strong>{summary.count}</strong>
          </S.SummaryItem>
          <S.SummaryItem>
            <span>Σ Desp. Motorista</span>
            <strong style={{ color: "#f59e0b" }}>
              {renderCurrency(summary.despesaMotorista)}
            </strong>
          </S.SummaryItem>
          <S.SummaryItem>
            <span>Σ Desp. Operacional</span>
            <strong style={{ color: "#3b82f6" }}>
              {renderCurrency(summary.despesaOperacional)}
            </strong>
          </S.SummaryItem>
          <S.SummaryItem>
            <span>Σ Total Geral</span>
            <strong style={{ color: "#10b981" }}>
              {renderCurrency(summary.total)}
            </strong>
          </S.SummaryItem>
        </S.SummaryRow>
      </S.ContentBox>

      <AdvancedFilter
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        groups={filterGroups}
        values={filterValues}
        onChange={setFilterValues}
        onClear={handleClear}
        searchPlaceholder="Buscar motorista, veículo ou rota..."
        searchValue={search}
        onSearchChange={setSearch}
      />
    </S.Container>
  );
}
