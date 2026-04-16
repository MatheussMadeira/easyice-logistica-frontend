import type { Field } from "../../../components/Modal";
import { Fuel, Receipt } from "lucide-react";

export const EXPENSE_TYPES = [
  { type: "COMBUSTIVEL", label: "Combustível", icon: Fuel, color: "#f59e0b" },
  {
    type: "DESPESA_GENERICA",
    label: "Despesa",
    icon: Receipt,
    color: "#8b5cf6",
  },
] as const;

const GAS_STATION_OPTIONS = [
  { label: "🏪 Conveniado", value: "CONVENIADO" },
  { label: "🛣️ Estrada", value: "ESTRADA" },
];

const CATEGORY_OPTIONS = [
  { label: "Alimentação", value: "ALIMENTACAO" },
  { label: "Hospedagem", value: "HOSPEDAGEM" },
  { label: "Outros", value: "OUTROS" },
];

const GAS_STATION_LABELS: Record<string, string> = {
  CONVENIADO: "🏪 Conveniado",
  ESTRADA: "🛣️ Estrada",
};

export function getExpenseConfig(type: string) {
  return EXPENSE_TYPES.find((t) => t.type === type) ?? EXPENSE_TYPES[1];
}

export function getExpenseLabel(expense: any) {
  if (expense.type === "COMBUSTIVEL")
    return `${expense.fuelType ?? ""} • ${expense.liters ?? 0}L`;
  return expense.category ?? "Despesa";
}

export function getExpenseSub(expense: any) {
  if (expense.type === "COMBUSTIVEL")
    return GAS_STATION_LABELS[expense.gasStationName] ?? "—";
  return expense.description ?? "";
}

export function getExpenseAmount(expense: any): number {
  return expense.amount ?? 0;
}

const receiptField = (
  receiptFile: File | null,
  setReceiptFile: (f: File | null) => void
): Field => ({
  name: "receiptFile",
  label: "Foto da Nota Fiscal *",
  type: "file",
  value: receiptFile,
  required: true,
  onChange: (file: File | null) => setReceiptFile(file),
});

export const getExpenseFields = (
  type: string,
  form: Record<string, string>,
  setForm: (f: Record<string, string>) => void,
  receiptFile: File | null,
  setReceiptFile: (f: File | null) => void
): Field[] => {
  const f = (name: string, label: string, extra: Partial<Field>): Field => ({
    name,
    label,
    type: "text",
    value: form[name] ?? "",
    onChange: (v) => setForm({ ...form, [name]: v }),
    ...extra,
  });

  const baseFields: Record<string, Field[]> = {
    COMBUSTIVEL: [
      f("fuelType", "Tipo de Combustível", {
        type: "select",
        options: [
          { label: "Diesel", value: "DIESEL" },
          { label: "Arla", value: "ARLA" },
          { label: "Flex", value: "FLEX" },
          { label: "Gasolina", value: "GASOLINA" },
        ],
        required: true,
      }),
      f("liters", "Litros", {
        type: "number",
        placeholder: "50",
        required: true,
        halfWidth: true,
      }),
      f("value", "R$/Litro", {
        type: "number",
        placeholder: "6.50",
        required: true,
        halfWidth: true,
      }),
      f("km", "KM Atual", {
        type: "number",
        placeholder: "151000",
        halfWidth: true,
      }),
      f("gasStationName", "Tipo de Posto", {
        type: "select",
        options: GAS_STATION_OPTIONS,
        required: true,
        halfWidth: true,
      }),
    ],
    DESPESA_GENERICA: [
      f("category", "Categoria", {
        type: "select",
        options: CATEGORY_OPTIONS,
        required: true,
      }),
      f("amount", "Valor (R$)", {
        type: "number",
        placeholder: "50.00",
        required: true,
      }),
      f("description", "Descrição", {
        type: "text",
        placeholder: "Detalhes da despesa",
      }),
    ],
  };

  return [
    ...(baseFields[type] ?? []),
    receiptField(receiptFile, setReceiptFile),
  ];
};
