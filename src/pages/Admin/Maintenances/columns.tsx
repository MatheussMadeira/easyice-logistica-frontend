import type { Column } from "../../../components/Table";
import {
  createActionsColumn,
  createBadgeRenderer,
  renderKm,
  renderCurrency,
} from "../../../utils/columnRenderers";
import { UserX, UserCheck } from "lucide-react";

export interface MaintenanceRecord {
  _id: string;
  date: string;
  vehiclePlate: string;
  vehicleModel: string;
  driverName: string;
  maintenanceType: "PREVENTIVA" | "CORRETIVA";
  itemName: string;
  km: number;
  unitCost: number;
  quantity: number;
  totalCost: number;
}

export interface MaintenanceItem {
  _id: string;
  description: string;
  vehicleId: { _id: string; plate: string; vehicleModel: string };
  periodicityKm: number;
  periodicityDays: number;
  periodicityHorimetro: number;
  active: boolean;
}

const maintenanceTypeBadge = createBadgeRenderer<
  MaintenanceRecord["maintenanceType"]
>({
  PREVENTIVA: {
    label: "Preventiva",
    bgColor: "rgba(59,130,246,0.1)",
    textColor: "#3b82f6",
  },
  CORRETIVA: {
    label: "Corretiva",
    bgColor: "rgba(245,158,11,0.1)",
    textColor: "#f59e0b",
  },
});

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

export const getRecordColumns = (): Column<MaintenanceRecord>[] => [
  {
    key: "date",
    label: "Data",
    render: (row) => new Date(row.date).toLocaleDateString("pt-BR"),
  },
  { key: "vehiclePlate", label: "Placa" },
  { key: "driverName", label: "Motorista" },
  {
    key: "maintenanceType",
    label: "Tipo",
    render: (row) => maintenanceTypeBadge(row.maintenanceType),
  },
  { key: "itemName", label: "Item" },
  { key: "km", label: "KM", render: (row) => renderKm(row.km) },
  {
    key: "totalCost",
    label: "Custo Total",
    render: (row) => renderCurrency(row.totalCost),
  },
];

export const getCatalogColumns = (
  onEdit: (item: MaintenanceItem) => void,
  onToggle: (item: MaintenanceItem) => void
): Column<MaintenanceItem>[] => [
  { key: "description", label: "Descrição" },
  {
    key: "vehicleId",
    label: "Veículo",
    render: (row) => (
      <span style={{ fontSize: 13 }}>
        {row.vehicleId?.plate} — {row.vehicleId?.vehicleModel}
      </span>
    ),
  },
  {
    key: "periodicityKm",
    label: "Periodicidade",
    render: (row) => {
      if (row.periodicityHorimetro > 0)
        return (
          <span>
            <span
              style={{
                fontSize: "14px",
                fontWeight: 600,
                padding: "2px 8px",
                borderRadius: "999px",
                background: "rgba(168,85,247,0.1)",
                color: "#a855f7",
                marginRight: "12px",
              }}
            >
              Horímetro
            </span>
            {row.periodicityHorimetro}h
          </span>
        );
      if (row.periodicityDays > 0)
        return (
          <span>
            <span
              style={{
                fontSize: "11px",
                fontWeight: 600,
                padding: "2px 8px",
                borderRadius: "999px",
                background: "rgba(245,158,11,0.1)",
                color: "#f59e0b",
                marginRight: "6px",
              }}
            >
              Dias
            </span>
            {row.periodicityDays} dias
          </span>
        );
      if (row.periodicityKm > 0)
        return (
          <span>
            <span
              style={{
                fontSize: "11px",
                fontWeight: 600,
                padding: "2px 8px",
                borderRadius: "999px",
                background: "rgba(59,130,246,0.1)",
                color: "#3b82f6",
                marginRight: "6px",
              }}
            >
              KM
            </span>
            {renderKm(row.periodicityKm)}
          </span>
        );
      return <span style={{ color: "#52525b" }}>—</span>;
    },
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
