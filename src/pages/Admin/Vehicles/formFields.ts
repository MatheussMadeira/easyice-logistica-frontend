import { createFieldBuilder } from "../../../utils/formBuilder";
import type { Vehicle } from "./columns";

export interface VehicleFormData {
  plate: string;
  vehicleModel: string;
  currentKm: string;
  nextMaintenanceKm: string;
  maintenanceIntervalKm: string;
  concludeMaintenance: string;
  maintenanceOverride: string;
  hasHorimetro: string;
  currentHorimetro: string;
  nextMaintenanceHorimetro: string;
  concludeMaintenanceHorimetro: string;
  horimetroInterval: string; 
}

export const getVehicleFormFields = (
  formData: VehicleFormData,
  setFormData: (data: VehicleFormData) => void,
  editingVehicle: Vehicle | null
) => {
  const field = createFieldBuilder(formData, setFormData);

  return [
    field(
      "plate",
      {
        label: "Placa do Veículo",
        type: "text",
        placeholder: "ABC-1234",
        required: true,
        halfWidth: true,
        disabled: !!editingVehicle,
      },
      (val) => val.toUpperCase()
    ),

    field("vehicleModel", {
      label: "Modelo (Marca/Ano)",
      type: "text",
      placeholder: "Ex: Scania R450 2022",
      required: true,
      halfWidth: true,
    }),

    field("currentKm", {
      label: "Quilometragem Atual",
      type: "number",
      placeholder: "150000",
      required: true,
      halfWidth: true,
    }),

    field("maintenanceIntervalKm", {
      label: "Intervalo de Manutenção (KM)",
      type: "number",
      placeholder: "Ex: 1000",
      required: true,
      halfWidth: true,
    }),
    field("hasHorimetro", {
      label: "Possui Horímetro?",
      type: "select",
      halfWidth: true,
      options: [
        { label: "Não", value: "false" },
        { label: "Sim", value: "true" },
      ],
    }),
    ...(formData.hasHorimetro === "true"
      ? [
          field("currentHorimetro", {
            label: "Horímetro Atual (horas)",
            type: "number",
            placeholder: "Ex: 1250",
            halfWidth: true,
          }),
          field("nextMaintenanceHorimetro", {
            label: "Próxima Manutenção (horas)",
            type: "number",
            placeholder: "Ex: 1500",
            halfWidth: true,
          }),
        ]
      : []),
    field("nextMaintenanceKm", {
      label: "KM da Próxima Revisão",
      type: "number",
      placeholder: "160000",
      required: true,
      halfWidth: true,
    }),
    ...(editingVehicle?.status === "MANUTENCAO" && editingVehicle?.hasHorimetro
      ? [
          field("concludeMaintenanceHorimetro", {
            label: "✅ Concluir Manutenção de Horímetro?",
            type: "select",
            halfWidth: true,
            options: [
              { label: "Não", value: "false" },
              { label: "Sim — Definir próximo intervalo", value: "true" },
            ],
          }),
          ...(formData.concludeMaintenanceHorimetro === "true"
            ? [
                field("horimetroInterval", {
                  label: "Intervalo até próxima (horas)",
                  type: "number",
                  placeholder: "Ex: 250",
                  halfWidth: true,
                }),
              ]
            : []),
        ]
      : []),
    ...(editingVehicle?.status === "MANUTENCAO"
      ? [
          field("concludeMaintenance", {
            label: "✅ Manutenção Concluída?",
            type: "select",
            halfWidth: true,
            options: [
              { label: "Não", value: "false" },
              { label: "Sim — Veículo pronto para uso", value: "true" },
            ],
          }),

          field("maintenanceOverride", {
            label: "⚠️ Liberar para uso temporário?",
            type: "select",
            halfWidth: true,
            options: [
              { label: "Não", value: "false" },
              { label: "Sim — Liberar próxima viagem", value: "true" },
            ],
          }),
        ]
      : []),
  ];
};
