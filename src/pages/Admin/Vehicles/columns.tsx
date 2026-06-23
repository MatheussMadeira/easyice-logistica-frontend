import type { Column } from "../../../components/Table";
import {
  createActionsColumn,
  createBadgeRenderer,
  renderKm,
} from "../../../utils/columnRenderers";
import { PowerOff } from "lucide-react";

export interface Vehicle {
  _id: string;
  plate: string;
  vehicleModel: string;
  currentKm: number;
  nextMaintenanceKm: number;
  maintenanceIntervalKm: number;
  maintenanceOverride: boolean;
  status: "DISPONIVEL" | "EM_ROTA" | "MANUTENCAO";
  active: boolean;
  hasHorimetro: boolean;
  currentHorimetro: number;
  nextMaintenanceHorimetro: number;
}

const statusBadge = createBadgeRenderer<Vehicle["status"]>({
  DISPONIVEL: {
    label: "Disponível",
    bgColor: "rgba(16,185,129,0.1)",
    textColor: "#10b981",
  },
  EM_ROTA: {
    label: "Em Viagem",
    bgColor: "rgba(59,130,246,0.1)",
    textColor: "#3b82f6",
  },
  MANUTENCAO: {
    label: "Em Manutenção",
    bgColor: "rgba(245,158,11,0.1)",
    textColor: "#f59e0b",
  },
});

export const getVehicleColumns = (
  onEdit: (v: Vehicle) => void,
  onDisable: (v: Vehicle) => void
): Column<Vehicle>[] => [
  { key: "plate", label: "Placa" },
  { key: "vehicleModel", label: "Modelo/Veículo" },
  {
    key: "currentKm",
    label: "KM Atual",
    render: (row) => renderKm(row.currentKm),
  },
  { key: "status", label: "Status", render: (row) => statusBadge(row.status) },

  createActionsColumn(onEdit, onDisable, {
    icon: <PowerOff size={18} />,
    title: "Desativar Veículo",
    className: "delete",
  }),
];
