import type { Vehicle } from "../Vehicles/columns";
import type { Field } from "../../../components/Modal";

// ── Criar OS ─────────────────────────────────────
export interface OSFormData {
  tipo: string;
  veiculoId: string;
  executorId: string;
  prioridade: string;
  descricao: string;
  periodicidadeHorimetro?: string;
}

export const DEFAULT_OS_FORM: OSFormData = {
  tipo: "CORRETIVA",
  veiculoId: "",
  executorId: "",
  prioridade: "NORMAL",
  descricao: "",
  periodicidadeHorimetro: "",
};

export const getOSFormFields = (
  formData: OSFormData,
  setFormData: (d: OSFormData) => void,
  vehicles: Vehicle[],
  admins: { _id: string; name: string }[],
  maintenanceItems: {
    _id: string;
    description: string;
    vehicleId: any;
    periodicityKm?: number;
    periodicityDays?: number;
    periodicityHorimetro?: number;
  }[]
): Field[] => [
  {
    name: "veiculoId",
    label: "Veículo",
    type: "select",
    value: formData.veiculoId,
    required: true,
    options: vehicles.map((v) => ({
      label: `${v.plate} — ${v.vehicleModel}`,
      value: v._id,
    })),
    onChange: (v) => setFormData({ ...formData, veiculoId: v, descricao: "" }),
  },

  {
    name: "tipo",
    label: "Tipo de OS",
    type: "select",
    value: formData.tipo,
    required: true,
    options: [
      { label: "Corretiva — Problema a resolver", value: "CORRETIVA" },
      { label: "Preventiva — Manutenção programada", value: "PREVENTIVA" },
    ],
    onChange: (v) => setFormData({ ...formData, tipo: v, descricao: "" }),
  },

  {
    name: "executorId",
    label: "Executor",
    type: "select",
    value: formData.executorId,
    required: true,
    options: admins.map((a) => ({ label: a.name, value: a._id })),
    onChange: (v) => setFormData({ ...formData, executorId: v }),
  },

  {
    name: "prioridade",
    label: "Prioridade",
    type: "select",
    value: formData.prioridade,
    required: true,
    options: [
      { label: "Normal", value: "NORMAL" },
      { label: "Alta", value: "ALTA" },
      { label: "Emergência", value: "EMERGENCIA" },
    ],
    onChange: (v) => setFormData({ ...formData, prioridade: v }),
  },

  ...(formData.tipo === "PREVENTIVA"
    ? formData.veiculoId
      ? [
          {
            name: "descricao",
            label: "Manutenção Preventiva",
            type: "select",
            value: formData.descricao,
            required: true,
            options: maintenanceItems
              .filter(
                (m) =>
                  String(m.vehicleId?._id ?? m.vehicleId) === formData.veiculoId
              )
              .map((m) => ({
                label: `${m.description}${
                  (m?.periodicityHorimetro ?? 0) > 0 
                    ? ` — a cada ${m.periodicityHorimetro}h`
                    : (m?.periodicityKm ?? 0) > 0 
                    ? ` — a cada ${m.periodicityKm}km`
                    : (m?.periodicityDays ?? 0) > 0 
                    ? ` — a cada ${m.periodicityDays} dias`
                    : ""
                }`,
                value: m._id,
              })),
            onChange: (id: string) => {
              const item = maintenanceItems.find((m) => m._id === id);
              setFormData({
                ...formData,
                descricao: item?.description ?? id,
                periodicidadeHorimetro: item?.periodicityHorimetro
                  ? item.periodicityHorimetro.toString()
                  : "",
              });
            },
          },
        ]
      : [
          {
            name: "descricao",
            label: "Manutenção Preventiva",
            type: "select",
            value: "",
            disabled: true,
            options: [{ label: "Selecione um veículo primeiro", value: "" }],
            onChange: () => {},
          },
        ]
    : [
        {
          name: "descricao",
          label: "Descrição do Problema",
          type: "textarea",
          value: formData.descricao,
          required: true,
          placeholder: "Descreva o que precisa ser feito...",
          onChange: (v: string) => setFormData({ ...formData, descricao: v }),
        },
      ]),
];

// ── Atualizar OS (executor) ───────────────────────
export interface OSUpdateFormData {
  situacao: string;
  dataPrevista: string;
  observacoes: string;
  relatorioFinal: string;
  valorPecas?: string;
  valorMaoDeObra?: string;
  pecasUtilizadas?: string;
  dataFechamento?: string;
}

export const DEFAULT_OS_UPDATE: OSUpdateFormData = {
  situacao: "EM_PROCESSO",
  dataPrevista: "",
  observacoes: "",
  relatorioFinal: "",
  valorPecas: "0",
  valorMaoDeObra: "0",
  pecasUtilizadas: "",

  dataFechamento: new Date().toISOString().slice(0, 10),
};

export const getOSUpdateFields = (
  formData: OSUpdateFormData,
  setFormData: (d: OSUpdateFormData) => void,
  osSituacao: string
): Field[] => [
  {
    name: "situacao",
    label: "Atualizar Status",
    type: "select",
    value: formData.situacao,
    required: true,
    options:
      osSituacao === "EM_ABERTO"
        ? [
            { label: "Em Aberto", value: "EM_ABERTO" },
            { label: "Em Processo", value: "EM_PROCESSO" },
          ]
        : [
            { label: "Em Processo", value: "EM_PROCESSO" },
            { label: "Concluído", value: "CONCLUIDO" },
          ],
    onChange: (v) => setFormData({ ...formData, situacao: v }),
  },

  ...(formData.situacao !== "CONCLUIDO"
    ? [
        {
          name: "dataPrevista",
          label: "Data Prevista",
          type: "date",
          value: formData.dataPrevista,
          halfWidth: true,
          onChange: (v: string) =>
            setFormData({ ...formData, dataPrevista: v }),
        },
        {
          name: "observacoes",
          label: "Observações Técnicas",
          type: "textarea",
          value: formData.observacoes,
          placeholder: "Descreva o andamento...",
          onChange: (v: string) => setFormData({ ...formData, observacoes: v }),
        },
      ]
    : []),

  ...(formData.situacao === "CONCLUIDO"
    ? [
        {
          name: "dataFechamento",
          label: "Data de Fechamento",
          type: "date", // 👈
          value:
            formData.dataFechamento ?? new Date().toISOString().slice(0, 10),
          halfWidth: true,
          required: true,
          onChange: (v: string) =>
            setFormData({ ...formData, dataFechamento: v }),
        },
        {
          name: "pecasUtilizadas",
          label: "Peças Utilizadas",
          type: "text", // 👈
          value: formData.pecasUtilizadas ?? "",
          halfWidth: true,
          placeholder: "Ex: Filtro de óleo, correia...",
          onChange: (v: string) =>
            setFormData({ ...formData, pecasUtilizadas: v }),
        },
        {
          name: "valorPecas",
          label: "Valor das Peças (R$)",
          type: "number",
          value: formData.valorPecas ?? "0",
          halfWidth: true,
          placeholder: "0,00",
          onChange: (v: string) => setFormData({ ...formData, valorPecas: v }),
        },
        {
          name: "valorMaoDeObra",
          label: "Mão de Obra (R$)",
          type: "number",
          value: formData.valorMaoDeObra ?? "0",
          halfWidth: true,
          placeholder: "0,00",
          onChange: (v: string) =>
            setFormData({ ...formData, valorMaoDeObra: v }),
        },
        {
          name: "relatorioFinal",
          label: "Relatório Final",
          type: "textarea",
          value: formData.relatorioFinal,
          placeholder: "Descreva o serviço realizado...",
          onChange: (v: string) =>
            setFormData({ ...formData, relatorioFinal: v }),
        },
      ]
    : []),
];

// ── Concluir OS ───────────────────────────────────
export interface ConcludeFormData {
  valorPecas: string;
  valorMaoDeObra: string;
  observacoes: string;
}

export const DEFAULT_CONCLUDE: ConcludeFormData = {
  valorPecas: "0",
  valorMaoDeObra: "0",
  observacoes: "",
};

export const getConcludeFields = (
  formData: ConcludeFormData,
  setFormData: (d: ConcludeFormData) => void
): Field[] => [
  {
    name: "valorPecas",
    label: "Valor das Peças (R$)",
    type: "number",
    value: formData.valorPecas,
    halfWidth: true,
    placeholder: "0,00",
    onChange: (v) => setFormData({ ...formData, valorPecas: v }),
  },
  {
    name: "valorMaoDeObra",
    label: "Mão de Obra (R$)",
    type: "number",
    value: formData.valorMaoDeObra,
    halfWidth: true,
    placeholder: "0,00",
    onChange: (v) => setFormData({ ...formData, valorMaoDeObra: v }),
  },
  {
    name: "observacoes",
    label: "Relatório Final",
    type: "textarea",
    value: formData.observacoes,
    placeholder: "Descreva o serviço realizado...",
    onChange: (v) => setFormData({ ...formData, observacoes: v }),
  },
];
