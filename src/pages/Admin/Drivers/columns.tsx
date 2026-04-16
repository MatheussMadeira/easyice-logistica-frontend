import type { Column } from "../../../components/Table";
import {
  createActionsColumn,
  createBadgeRenderer,
  renderCurrency,
} from "../../../utils/columnRenderers";
import { UserX, UserCheck } from "lucide-react";

export interface Driver {
  _id: string;
  name: string;
  phone: string;
  dailyAllowanceValue: number;
  active: boolean;
  role: "ADMIN" | "DRIVER";
  cnhType?: string;
  cnhExpiry?: Date;
}
const activeStatusBadge = createBadgeRenderer<string>({
  true: {
    label: "Ativo",
    bgColor: "rgba(16,185,129,0.1)",
    textColor: "#10b981",
  },
  false: {
    label: "Inativo",
    bgColor: "rgba(239,68,68,0.1)",
    textColor: "#ef4444",
  },
});
const roleBadge = createBadgeRenderer<Driver["role"]>({
  ADMIN: {
    label: "Admin",
    bgColor: "rgba(139,92,246,0.1)",
    textColor: "#8b5cf6",
  },
  DRIVER: {
    label: "Motorista",
    bgColor: "rgba(59,130,246,0.1)",
    textColor: "#3b82f6",
  },
});

export const getDriverColumns = (
  onEdit: (d: Driver) => void,
  onToggle: (d: Driver) => void
): Column<Driver>[] => [
  { key: "name", label: "Nome" },
  { key: "phone", label: "Telefone" },
  { key: "role", label: "Perfil", render: (row) => roleBadge(row.role) },
  {
    key: "cnhType",
    label: "CNH",
    render: (row) => {
      if (row.role !== "DRIVER")
        return <span style={{ color: "#3f3f46" }}>—</span>;
      if (!row.cnhType) return <span style={{ color: "#3f3f46" }}>—</span>;

      const isExpiring =
        row.cnhExpiry &&
        new Date(row.cnhExpiry) <=
          new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

      const isExpired = row.cnhExpiry && new Date(row.cnhExpiry) < new Date();

      return (
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            color: isExpired ? "#ef4444" : isExpiring ? "#f59e0b" : "#fafafa",
            fontSize: 13,
          }}
        >
          {row.cnhType}
          {isExpired && " ⚠️ Vencida"}
          {!isExpired && isExpiring && " ⏳ Vencendo"}
        </span>
      );
    },
  },
  {
    key: "dailyAllowanceValue",
    label: "Diária",
    render: (row) =>
      row.role === "DRIVER" ? renderCurrency(row.dailyAllowanceValue) : "—",
  },
  {
    key: "active",
    label: "Status",
    render: (row) => activeStatusBadge(String(row.active)),
  },
  createActionsColumn(onEdit, onToggle, {
    icon: (row) => (row.active ? <UserX size={18} /> : <UserCheck size={18} />),
    title: (row) => (row.active ? "Desativar" : "Ativar"),
    className: (row) => (row.active ? "delete" : "activate"),
  }),
];
