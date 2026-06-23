import { createFieldBuilder } from "../../../utils/formBuilder";

export interface CatalogFormData {
  description: string;
  vehicleId: string;
  periodicityKm: string;
  periodicityDays: string;
  periodicityHorimetro: string;
  tipoPeriodicidade: string;
}

export const getCatalogFormFields = (
  formData: CatalogFormData,
  setFormData: (data: CatalogFormData) => void,
  vehicles: {
    _id: string;
    plate: string;
    vehicleModel: string;
    hasHorimetro?: boolean;
  }[]
) => {
  const veiculoSelecionado = vehicles.find((v) => v._id === formData.vehicleId);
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
    field("tipoPeriodicidade", {
      label: "Tipo de Periodicidade",
      type: "select",
      required: true,
      options: [
        { label: "Por Quilometragem", value: "KM" },
        { label: "Por Dias", value: "DIAS" },
        ...(veiculoSelecionado?.hasHorimetro
          ? [{ label: "Por Horímetro", value: "HORIMETRO" }]
          : []),
      ],
    }),
    ...(formData.tipoPeriodicidade === "KM"
      ? [
          field("periodicityKm", {
            label: "Intervalo (KM)",
            type: "number",
            placeholder: "Ex: 10000",
            required: true,
          }),
        ]
      : []),

    ...(formData.tipoPeriodicidade === "DIAS"
      ? [
          field("periodicityDays", {
            label: "Intervalo (Dias)",
            type: "number",
            placeholder: "Ex: 90",
            required: true,
          }),
        ]
      : []),

    ...(formData.tipoPeriodicidade === "HORIMETRO"
      ? [
          field("periodicityHorimetro", {
            label: "Intervalo (Horas)",
            type: "number",
            placeholder: "Ex: 250",
            required: true,
          }),
        ]
      : []),
  ];
};
