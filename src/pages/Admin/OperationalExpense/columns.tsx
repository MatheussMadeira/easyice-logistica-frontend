import type { Column } from "../../../components/Table";
import {
  createActionsColumn,
  renderCurrency,
} from "../../../utils/columnRenderers";
import { PowerOff } from "lucide-react";

export interface OperationalExpense {
  _id: string;
  name: string;
  category: string;
  amount: number;
  date: string;
  exportedAt: string | null;
  vehicle: {
    _id: string;
    plate: string;
    vehicleModel: string;
  };
  active: boolean;
}

export const getOperationalExpenseColumns = (
  onEdit: (item: OperationalExpense) => void,
  onDisable: (item: OperationalExpense) => void
): Column<OperationalExpense>[] => [
  {
    key: "date",
    label: "Data",
    render: (row) => new Date(row.date).toLocaleDateString("pt-BR"),
  },
  { key: "name", label: "Descrição" },
  { key: "category", label: "Categoria" },
  {
    key: "vehicle",
    label: "Veículo",
    render: (row) =>
      row.vehicle ? `${row.vehicle.plate} — ${row.vehicle.vehicleModel}` : "—",
  },
  {
    key: "amount",
    label: "Valor",
    render: (row) => renderCurrency(row.amount),
  },
  {
    key: "exportedAt",
    label: "Exportado",
    render: (row) =>
      row.exportedAt ? (
        <span style={{ color: "#10b981", fontSize: "12px" }}>✅ Sim</span>
      ) : (
        <span style={{ color: "#f59e0b", fontSize: "12px" }}>⏳ Pendente</span>
      ),
  },
  createActionsColumn(onEdit, onDisable, {
    icon: <PowerOff size={18} />,
    title: "Desativar",
    className: "delete",
  }),
];
