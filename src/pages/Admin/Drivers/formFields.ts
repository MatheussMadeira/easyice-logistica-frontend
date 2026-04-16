import type { Driver } from "./columns";
import { createFieldBuilder } from "../../../utils/formBuilder";

export interface DriverFormData {
  name: string;
  phone: string;
  password: string;
  role: string;
  dailyAllowanceValue: string;
  cnhType: string;
  cnhExpiry: string;
}
const CNH_OPTIONS = [
  { label: "A", value: "A" },
  { label: "B", value: "B" },
  { label: "C", value: "C" },
  { label: "D", value: "D" },
  { label: "E", value: "E" },
  { label: "AB", value: "AB" },
  { label: "AC", value: "AC" },
  { label: "AD", value: "AD" },
  { label: "AE", value: "AE" },
];

export const getDriverFormFields = (
  formData: DriverFormData,
  setFormData: (data: DriverFormData) => void,
  editingDriver: Driver | null
) => {
  const field = createFieldBuilder(formData, setFormData);

  return [
    field("name", {
      label: "Nome Completo",
      type: "text",
      placeholder: "Ex: João da Silva",
      required: true,
    }),
    field("phone", {
      label: "Telefone de Acesso",
      type: "tel",
      placeholder: "31999999999",
      required: true,
      halfWidth: true,
    }),
    field("password", {
      label: editingDriver ? "Nova Senha (opcional)" : "Senha Provisória",
      type: "password",
      placeholder: "••••••••",
      required: !editingDriver,
      halfWidth: true,
    }),
    field("role", {
      label: "Perfil de Acesso",
      type: "select",
      required: true,
      halfWidth: true,
      options: [
        { label: "Motorista", value: "DRIVER" },
        { label: "Administrador", value: "ADMIN" },
      ],
    }),

    // ── Só aparece se for DRIVER ──────────────────────
    ...(formData.role === "DRIVER"
      ? [
          field("dailyAllowanceValue", {
            label: "Valor da Diária (R$)",
            type: "number",
            step: "0.01",
            placeholder: "150.00",
            required: true,
            halfWidth: true,
          }),
          field("cnhType", {
            label: "Categoria CNH",
            type: "select",
            halfWidth: true,
            options: CNH_OPTIONS,
          }),
          field("cnhExpiry", {
            label: "Validade da CNH",
            type: "date",
            halfWidth: true,
          }),
        ]
      : []),
  ];
};
