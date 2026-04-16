import { createFieldBuilder } from "../../../utils/formBuilder";

export interface CatalogFormData {
  description: string;
  vehicleId: string;
  periodicityKm: string;
  periodicityDays: string;
}

export const getCatalogFormFields = (
  formData: CatalogFormData,
  setFormData: (data: CatalogFormData) => void,
  vehicles: { _id: string; plate: string; vehicleModel: string }[] // ← novo param
) => {
  const field = createFieldBuilder(formData, setFormData);
  return [
    field("description", {
      label: "Descrição do Item",
      type: "text",
      placeholder: "Ex: Troca de Óleo",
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
    field("periodicityKm", {
      label: "Periodicidade (KM)",
      type: "number",
      placeholder: "Ex: 10000",
      halfWidth: true,
    }),
    field("periodicityDays", {
      label: "Periodicidade (Dias)",
      type: "number",
      placeholder: "Ex: 90",
      halfWidth: true,
    }),
  ];
};
