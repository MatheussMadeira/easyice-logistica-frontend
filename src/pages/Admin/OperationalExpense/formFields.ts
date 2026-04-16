import { createFieldBuilder } from "../../../utils/formBuilder";
import type { Vehicle } from "../Vehicles/columns";

export const COBLI_CATEGORIES = [
  "Seguro",
  "DPVAT",
  "IPVA, taxas e impostos",
  "Multas e infrações",
  "Pedágio",
  "Lavagem",
  "Pneus",
  "Documentação",
  "Ferramentas e acessórios",
  "Serviços",
  "Outros",
];

export interface OperationalExpenseFormData {
  name: string;
  vehicleId: string;
  category: string; // 👈
  amount: string; // 👈
  date: string; // 👈
}

export const getOperationalExpenseFormFields = (
  formData: OperationalExpenseFormData,
  setFormData: (data: OperationalExpenseFormData) => void,
  vehicles: Vehicle[]
) => {
  const field = createFieldBuilder(formData, setFormData);

  return [
    field("name", {
      label: "Descrição",
      type: "text",
      placeholder: "Ex: Seguro Bradesco 2026",
      required: true,
    }),
    field("vehicleId", {
      label: "Veículo",
      type: "select",
      required: true,
      options: vehicles.map((v) => ({
        label: `${v.plate} — ${v.vehicleModel}`,
        value: v._id,
      })),
    }),
    field("category", {
      label: "Categoria (Cobli)",
      type: "select",
      required: true,
      options: COBLI_CATEGORIES.map((c) => ({ label: c, value: c })),
    }),
    field("amount", {
      label: "Valor (R$)",
      type: "number",
      placeholder: "1500.00",
      required: true,
      halfWidth: true,
    }),
    field("date", {
      label: "Data da Despesa",
      type: "date",
      required: true,
      halfWidth: true,
    }),
  ];
};
