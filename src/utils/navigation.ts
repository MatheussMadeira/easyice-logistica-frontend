import {
  LayoutDashboard,
  Users,
  Truck,
  FileText,
  Settings,
  Wrench,
  Route,
  DollarSign,
  BarChart2,
  FileSpreadsheet,
  ClipboardList,
} from "lucide-react";

export const ADMIN_MENU = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard },
  { label: "Motoristas", path: "/admin/drivers", icon: Users },
  { label: "Frota", path: "/admin/vehicles", icon: Truck },
  { label: "Rotas", path: "/admin/routes", icon: Route },
  { label: "Diários", path: "/admin/diaries", icon: FileText },
  { label: "Ordens de Serviço", path: "/admin/os", icon: ClipboardList },
  { label: "Financeiro", path: "/admin/financial-report", icon: BarChart2 },
  { label: "Manutenções", path: "/admin/maintenance", icon: Wrench },
  {
    label: "Desp. Operacionais",
    path: "/admin/operational-expenses",
    icon: DollarSign,
  },
  {
    label: "Exportar Cobli",
    path: "/admin/cobli-export",
    icon: FileSpreadsheet,
  },
  { label: "Configurações", path: "/admin/settings", icon: Settings },
];

export const DRIVER_MENU = [
  { label: "Meu Diário", path: "/driver", icon: LayoutDashboard },
  { label: "Ordens de Serviço", path: "/driver/os", icon: ClipboardList }, // 👈
  { label: "Histórico", path: "/driver/history", icon: FileText },
  { label: "Meu Perfil", path: "/driver/profile", icon: Settings },
];
