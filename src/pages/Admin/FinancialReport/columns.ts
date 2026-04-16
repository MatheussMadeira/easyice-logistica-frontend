import type { FinancialReportRow } from "../../../hooks/useFinancialReport";

const CHAR_PX = 9.5;
const PADDING = 48;

export interface ColDef {
  key: string;
  label: string;
  minWidth: number;
  extraWidth?: number;
  getDisplayValue: (row: FinancialReportRow) => string;
  width?: number;
}

export function calcColWidths(
  cols: ColDef[],
  data: FinancialReportRow[]
): (ColDef & { width: number })[] {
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

export const FINANCIAL_COLS: ColDef[] = [
  {
    key: "date",
    label: "Data",
    minWidth: 90,
    getDisplayValue: (r) => new Date(r.date).toLocaleDateString("pt-BR"),
  },
  {
    key: "driverName",
    label: "Motorista",
    minWidth: 100,
    getDisplayValue: (r) => r.driverName,
  },
  {
    key: "vehicle",
    label: "Veículo",
    minWidth: 140,
    getDisplayValue: (r) => `${r.vehiclePlate} — ${r.vehicleModel}`,
  },
  {
    key: "routeName",
    label: "Rota",
    minWidth: 100,
    getDisplayValue: (r) => r.routeName,
  },
  {
    key: "totalKm",
    label: "KM",
    minWidth: 90,
    getDisplayValue: (r) =>
      r.status === "ABERTO"
        ? "Em andamento"
        : `${r.totalKm.toLocaleString("pt-BR")} km`,
  },

  {
    key: "combustivel",
    label: "Combustível",
    minWidth: 110,
    getDisplayValue: (r) =>
      r.combustivelTotal.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      }),
  },

  {
    key: "manutencao",
    label: "Manutenção",
    minWidth: 110,
    getDisplayValue: (r) =>
      r.manutencaoTotal.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      }),
  },

  {
    key: "generica",
    label: "Genéricas",
    minWidth: 100,
    getDisplayValue: (r) =>
      r.genericaTotal.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      }),
  },
  {
    key: "dailyAllowance",
    label: "Diárias",
    minWidth: 100,
    getDisplayValue: (r) =>
      r.dailyAllowance?.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      }) ?? "R$ 0,00",
  },
  {
    key: "despesaMotorista",
    label: "Desp. Motorista",
    minWidth: 120,
    getDisplayValue: (r) =>
      r.despesaMotorista.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      }),
  },
  {
    key: "despesaOperacional",
    label: "Desp. Operacional",
    minWidth: 130,
    getDisplayValue: (r) =>
      r.despesaOperacional.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      }),
  },
  {
    key: "total",
    label: "Total",
    minWidth: 100,
    getDisplayValue: (r) =>
      r.total.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }),
  },
  {
    key: "status",
    label: "Status",
    minWidth: 90,
    extraWidth: 24,
    getDisplayValue: (r) => r.status,
  },
];

export const ROW_HEIGHT = 52;
