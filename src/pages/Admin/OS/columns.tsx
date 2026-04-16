import { createBadgeRenderer } from "../../../utils/columnRenderers";
import type { OrdemServico } from "../../../hooks/useOrdemServico";
import { Eye, Trash2 } from "lucide-react";
import { ActionButton } from "../../../components/Table/ActionButtons";
import { Select, ConfigProvider, theme as antdTheme } from "antd";
import { useTheme } from "styled-components";

export const tipoBadge = createBadgeRenderer<"CORRETIVA" | "PREVENTIVA">({
  CORRETIVA: {
    label: "Corretiva",
    bgColor: "rgba(239,68,68,0.1)",
    textColor: "#ef4444",
  },
  PREVENTIVA: {
    label: "Preventiva",
    bgColor: "rgba(59,130,246,0.1)",
    textColor: "#3b82f6",
  },
});

export const prioridadeBadge = createBadgeRenderer<
  "NORMAL" | "ALTA" | "EMERGENCIA"
>({
  NORMAL: {
    label: "Normal",
    bgColor: "rgba(161,161,170,0.1)",
    textColor: "#a1a1aa",
  },
  ALTA: {
    label: "Alta",
    bgColor: "rgba(245,158,11,0.1)",
    textColor: "#f59e0b",
  },
  EMERGENCIA: {
    label: "Emergência",
    bgColor: "rgba(239,68,68,0.1)",
    textColor: "#ef4444",
  },
});

export const situacaoBadge = createBadgeRenderer<
  "EM_ABERTO" | "EM_PROCESSO" | "CONCLUIDO"
>({
  EM_ABERTO: {
    label: "Em Aberto",
    bgColor: "rgba(59,130,246,0.1)",
    textColor: "#3b82f6",
  },
  EM_PROCESSO: {
    label: "Em Processo",
    bgColor: "rgba(245,158,11,0.1)",
    textColor: "#f59e0b",
  },
  CONCLUIDO: {
    label: "Concluído",
    bgColor: "rgba(16,185,129,0.1)",
    textColor: "#10b981",
  },
});

// ── Column width calculation ──────────────────────
const CHAR_PX = 9.5;
const PADDING = 48;

export interface OSColDef {
  key: string;
  label: string;
  minWidth: number;
  extraWidth?: number;
  getDisplayValue: (row: OrdemServico) => string;
  width?: number;
}

export function calcOSColWidths(
  cols: OSColDef[],
  data: OrdemServico[]
): (OSColDef & { width: number })[] {
  return cols.map((col) => {
    const headerLen = col.label.length;
    const maxDataLen = data.reduce((max, row) => {
      const len = col.getDisplayValue(row).length;
      return len > max ? len : max;
    }, 0);
    const width =
      Math.max(
        col.minWidth,
        Math.max(headerLen, maxDataLen) * CHAR_PX + PADDING
      ) + (col.extraWidth ?? 0);
    return { ...col, width };
  });
}

export const OS_COLS: OSColDef[] = [
  {
    key: "numeroOS",
    label: "#OS",
    minWidth: 60,
    getDisplayValue: (r) => `#${r.numeroOS}`,
  },
  {
    key: "tipo",
    label: "Tipo",
    minWidth: 90,
    extraWidth: 24,
    getDisplayValue: (r) => r.tipo,
  },
  {
    key: "veiculo",
    label: "Veículo",
    minWidth: 140,
    getDisplayValue: (r) => `${r.veiculo?.plate} — ${r.veiculo?.vehicleModel}`,
  },
  {
    key: "solicitante",
    label: "Solicitante",
    minWidth: 100,
    getDisplayValue: (r) => r.solicitante?.name ?? "—",
  },
  {
    key: "executor",
    label: "Executor",
    minWidth: 100,
    getDisplayValue: (r) => r.executor?.name ?? "Não atribuído",
  },
  {
    key: "prioridade",
    label: "Prioridade",
    minWidth: 90,
    extraWidth: 24,
    getDisplayValue: (r) => r.prioridade,
  },
  {
    key: "situacao",
    label: "Situação",
    minWidth: 100,
    extraWidth: 24,
    getDisplayValue: (r) => r.situacao,
  },
  {
    key: "dataPrevista",
    label: "Previsão",
    minWidth: 90,
    getDisplayValue: (r) =>
      r.dataPrevista
        ? new Date(r.dataPrevista).toLocaleDateString("pt-BR")
        : "—",
  },
  {
    key: "pecasUtilizadas",
    label: "Peças",
    minWidth: 100, // 👈 novo
    getDisplayValue: (r) => (r as any).pecasUtilizadas ?? "—",
  },
  {
    key: "valorPecas",
    label: "Peças R$",
    minWidth: 90,
    getDisplayValue: (r) =>
      r.valorPecas > 0
        ? r.valorPecas.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })
        : "—",
  },
  {
    key: "valorMDO",
    label: "MDO R$",
    minWidth: 90,
    getDisplayValue: (r) =>
      r.valorMaoDeObra > 0
        ? r.valorMaoDeObra.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })
        : "—",
  },
  {
    key: "dataAbertura",
    label: "Abertura",
    minWidth: 90,
    getDisplayValue: (r) =>
      new Date(r.dataAbertura).toLocaleDateString("pt-BR"),
  },
  {
    key: "dataFechamento",
    label: "Fechamento",
    minWidth: 90, // 👈 novo
    getDisplayValue: (r) =>
      r.dataFechamento
        ? new Date(r.dataFechamento).toLocaleDateString("pt-BR")
        : "—",
  },
  { key: "actions", label: "Ações", minWidth: 90, getDisplayValue: () => "" },
];

// ── Inline edit helpers ───────────────────────────
interface EditState {
  id: string;
  field: string;
}

const InlineSelect = ({
  value,
  options,
  onChange,
  onBlur,
}: {
  value: any;
  options: { label: string; value: string }[];
  onChange: (v: any) => void;
  onBlur: () => void;
}) => {
  const theme = useTheme();

  return (
    <ConfigProvider
      theme={{
        algorithm: antdTheme.darkAlgorithm,
        token: {
          colorPrimary: theme.colors.primary,
          colorBgContainer: theme.colors.background,
          colorBorder: theme.colors.border,
          colorText: theme.colors.text,
          colorBgElevated: theme.colors.surface,
          borderRadius: 6,
        },
      }}
    >
      <Select
        value={value}
        options={options}
        onChange={onChange}
        onBlur={onBlur}
        autoFocus
        open
        size="small"
        style={{ minWidth: 140 }}
        getPopupContainer={(t) => t.parentElement!}
      />
    </ConfigProvider>
  );
};

const InlineInput = ({ value, type, onBlur, onChange }: any) => (
  <input
    type={type}
    value={value}
    autoFocus
    onChange={(e) => onChange(e.target.value)}
    onBlur={onBlur}
    onKeyDown={(e: any) => e.key === "Enter" && onBlur()}
    style={{
      background: "transparent",
      border: "1px solid #3b82f6",
      borderRadius: 4,
      color: "inherit",
      fontSize: 12,
      padding: "2px 6px",
      width: "100%",
    }}
  />
);

export const getOSColumnRenderers = (
  cols: (OSColDef & { width: number })[],
  editingCell: EditState | null,
  editValue: any,
  setEditingCell: (c: EditState | null) => void,
  setEditValue: (v: any) => void,
  onSave: (id: string, field: string) => void,
  admins: { _id: string; name: string }[],
  onView: (os: OrdemServico) => void,
  onDelete: (os: OrdemServico) => void
) => {
  const isEditing = (id: string, field: string) =>
    editingCell?.id === id && editingCell?.field === field;

  const start = (id: string, field: string, val: any) => {
    setEditingCell({ id, field });
    setEditValue(val);
  };

  const editStyle: React.CSSProperties = {
    cursor: "pointer",
    borderBottom: "1px dashed #52525b",
  };

  return cols.map((col) => ({
    key: col.key,
    label: col.label,
    width: col.width,
    render: (row: OrdemServico) => {
      const isConcluido = row.situacao === "CONCLUIDO";

      switch (col.key) {
        case "numeroOS":
          return <strong style={{ color: "#a1a1aa" }}>#{row.numeroOS}</strong>;

        case "tipo":
          return tipoBadge(row.tipo);

        case "veiculo":
          return (
            <span style={{ fontSize: 12 }}>
              {row.veiculo?.plate} — {row.veiculo?.vehicleModel}
            </span>
          );

        case "solicitante":
          return <span>{row.solicitante?.name ?? "—"}</span>;

        case "executor":
          return isEditing(row._id, "executor") ? (
            <InlineSelect
              value={editValue}
              options={[
                { label: "Não atribuído", value: "" },
                ...admins.map((a) => ({ label: a.name, value: a._id })),
              ]}
              onChange={setEditValue}
              onBlur={() => onSave(row._id, "executorId")}
            />
          ) : (
            <span
              onClick={() =>
                !isConcluido &&
                start(row._id, "executor", row.executor?._id ?? "")
              }
              style={!isConcluido ? editStyle : {}}
            >
              {row.executor?.name ?? (
                <span style={{ color: "#52525b" }}>Atribuir →</span>
              )}
            </span>
          );

        case "prioridade":
          return isEditing(row._id, "prioridade") ? (
            <InlineSelect
              value={editValue}
              options={[
                { label: "Normal", value: "NORMAL" },
                { label: "Alta", value: "ALTA" },
                { label: "Emergência", value: "EMERGENCIA" },
              ]}
              onChange={setEditValue}
              onBlur={() => onSave(row._id, "prioridade")}
            />
          ) : (
            <span
              onClick={() =>
                !isConcluido && start(row._id, "prioridade", row.prioridade)
              }
              style={!isConcluido ? { cursor: "pointer" } : {}}
            >
              {prioridadeBadge(row.prioridade)}
            </span>
          );

        case "situacao":
          return isEditing(row._id, "situacao") ? (
            <InlineSelect
              value={editValue}
              options={[
                { label: "Em Aberto", value: "EM_ABERTO" },
                { label: "Em Processo", value: "EM_PROCESSO" },
              ]}
              onChange={setEditValue}
              onBlur={() => onSave(row._id, "situacao")}
            />
          ) : (
            <span
              onClick={() =>
                !isConcluido && start(row._id, "situacao", row.situacao)
              }
              style={!isConcluido ? { cursor: "pointer" } : {}}
            >
              {situacaoBadge(row.situacao)}
            </span>
          );

        case "dataPrevista":
          return isEditing(row._id, "dataPrevista") ? (
            <InlineInput
              type="date"
              value={editValue}
              onChange={setEditValue}
              onBlur={() => onSave(row._id, "dataPrevista")}
            />
          ) : (
            <span
              onClick={() =>
                !isConcluido &&
                start(
                  row._id,
                  "dataPrevista",
                  row.dataPrevista ? row.dataPrevista.slice(0, 10) : ""
                )
              }
              style={
                !isConcluido ? { ...editStyle, fontSize: 12 } : { fontSize: 12 }
              }
            >
              {row.dataPrevista
                ? new Date(row.dataPrevista).toLocaleDateString("pt-BR")
                : "—"}
            </span>
          );

        case "valorPecas":
          return isEditing(row._id, "valorPecas") ? (
            <InlineInput
              type="number"
              value={editValue}
              onChange={setEditValue}
              onBlur={() => onSave(row._id, "valorPecas")}
            />
          ) : (
            <span
              onClick={() =>
                !isConcluido && start(row._id, "valorPecas", row.valorPecas)
              }
              style={
                !isConcluido ? { ...editStyle, fontSize: 12 } : { fontSize: 12 }
              }
            >
              {row.valorPecas > 0 ? (
                row.valorPecas.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })
              ) : (
                <span style={{ color: "#52525b" }}>—</span>
              )}
            </span>
          );

        case "valorMDO":
          return isEditing(row._id, "valorMaoDeObra") ? (
            <InlineInput
              type="number"
              value={editValue}
              onChange={setEditValue}
              onBlur={() => onSave(row._id, "valorMaoDeObra")}
            />
          ) : (
            <span
              onClick={() =>
                !isConcluido &&
                start(row._id, "valorMaoDeObra", row.valorMaoDeObra)
              }
              style={
                !isConcluido ? { ...editStyle, fontSize: 12 } : { fontSize: 12 }
              }
            >
              {row.valorMaoDeObra > 0 ? (
                row.valorMaoDeObra.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })
              ) : (
                <span style={{ color: "#52525b" }}>—</span>
              )}
            </span>
          );

        case "dataAbertura":
          return (
            <span style={{ fontSize: 12 }}>
              {new Date(row.dataAbertura).toLocaleDateString("pt-BR")}
            </span>
          );
        case "pecasUtilizadas":
          return (
            <span style={{ fontSize: 12 }}>
              {(row as any).pecasUtilizadas ? (
                (row as any).pecasUtilizadas
              ) : (
                <span style={{ color: "#52525b" }}>—</span>
              )}
            </span>
          );

        case "dataFechamento":
          return (
            <span style={{ fontSize: 12 }}>
              {row.dataFechamento ? (
                new Date(row.dataFechamento).toLocaleDateString("pt-BR")
              ) : (
                <span style={{ color: "#52525b" }}>—</span>
              )}
            </span>
          );
        case "actions":
          return (
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              {/* 👁 Ver detalhes */}
              <ActionButton
                className="edit"
                title="Ver detalhes"
                onClick={() => onView(row)}
              >
                <Eye size={16} />
              </ActionButton>
              {/* Deletar */}
              <ActionButton
                className="delete"
                title="Remover OS"
                onClick={() => onDelete(row)}
              >
                <Trash2 size={16} />
              </ActionButton>
            </div>
          );

        default:
          return null;
      }
    },
  }));
};
