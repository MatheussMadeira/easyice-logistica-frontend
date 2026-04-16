import type { FilterGroupConfig } from "../../../components/AdvancedFilter/types";
import type { OrdemServico } from "../../../hooks/useOrdemServico";

const STATIC_GROUPS: FilterGroupConfig[] = [
  {
    key: "situacao",
    label: "Situação",
    type: "multiselect",
    options: [
      { label: "Em Aberto", value: "EM_ABERTO" },
      { label: "Em Processo", value: "EM_PROCESSO" },
      { label: "Concluído", value: "CONCLUIDO" },
    ],
  },
  {
    key: "tipo",
    label: "Tipo",
    type: "multiselect",
    options: [
      { label: "Corretiva", value: "CORRETIVA" },
      { label: "Preventiva", value: "PREVENTIVA" },
    ],
  },
  {
    key: "prioridade",
    label: "Prioridade",
    type: "multiselect",
    options: [
      { label: "Normal", value: "NORMAL" },
      { label: "Alta", value: "ALTA" },
      { label: "Emergência", value: "EMERGENCIA" },
    ],
  },
  { key: "periodo", label: "Período", type: "daterange" },
];

function buildDynamic(data: OrdemServico[]): FilterGroupConfig[] {
  return [
    {
      key: "veiculo",
      label: "Veículo",
      type: "multiselect",
      options: [
        ...new Set(data.map((r) => r.veiculo?.plate).filter(Boolean)),
      ].map((p) => ({
        label: p!,
        value: p!,
      })),
    },
    {
      key: "executor",
      label: "Executor",
      type: "multiselect",
      options: [
        ...new Set(data.map((r) => r.executor?.name).filter(Boolean)),
      ].map((n) => ({
        label: n!,
        value: n!,
      })),
    },
  ];
}

export function buildOSFilterGroups(data: OrdemServico[]): FilterGroupConfig[] {
  return [...STATIC_GROUPS, ...buildDynamic(data)];
}
