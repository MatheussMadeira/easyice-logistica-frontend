import type { Column } from "../../../components/Table";
import {
  createActionsColumn,
  createBadgeRenderer,
} from "../../../utils/columnRenderers";
import { UserX, UserCheck } from "lucide-react";

export interface Route {
  _id: string;
  name: string;
  active: boolean;
}

const activeStatusBadge = createBadgeRenderer<string>({
  true: {
    label: "Ativa",
    bgColor: "rgba(16,185,129,0.1)",
    textColor: "#10b981",
  },
  false: {
    label: "Inativa",
    bgColor: "rgba(239,68,68,0.1)",
    textColor: "#ef4444",
  },
});

export const getRouteColumns = (
  onEdit: (r: Route) => void,
  onToggle: (r: Route) => void
): Column<Route>[] => [
  { key: "name", label: "Nome da Rota" },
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
