import type { FilterGroupConfig } from "../../../components/AdvancedFilter/types";
import type { FinancialReportRow } from "../../../hooks/useFinancialReport";

// Grupos estáticos — não dependem de dados
const STATIC_GROUPS: FilterGroupConfig[] = [
  { key: "periodo", label: "Período", type: "daterange" },
  {
    key: "status",
    label: "Situação",
    type: "multiselect",
    options: [
      { label: "Aberto", value: "ABERTO" },
      { label: "Fechado", value: "FECHADO" },
      { label: "Cancelado", value: "CANCELADO" },
    ],
  },
  {
    key: "gasStation",
    label: "Tipo de Posto",
    type: "multiselect",
    options: [
      { label: "Conveniado", value: "CONVENIADO" },
      { label: "Estrada", value: "ESTRADA" },
    ],
  },
];

function buildDynamicGroups(data: FinancialReportRow[]): FilterGroupConfig[] {
  return [
    {
      key: "driverName",
      label: "Motoristas",
      type: "multiselect",
      options: [...new Set(data.map((r) => r.driverName))].map((n) => ({
        label: n,
        value: n,
      })),
    },
    {
      key: "vehicle",
      label: "Veículos",
      type: "multiselect",
      options: [...new Set(data.map((r) => r.vehiclePlate))].map((plate) => {
        const model =
          data.find((r) => r.vehiclePlate === plate)?.vehicleModel ?? "";
        return { label: `${plate} — ${model}`, value: plate };
      }),
    },
    {
      key: "route",
      label: "Rotas",
      type: "multiselect",
      options: [...new Set(data.map((r) => r.routeName))]
        .filter((n) => n !== "—")
        .map((n) => ({ label: n, value: n })),
    },
  ];
}

export function buildFilterGroups(
  data: FinancialReportRow[]
): FilterGroupConfig[] {
  return [...STATIC_GROUPS, ...buildDynamicGroups(data)];
}
