import { createFieldBuilder } from "../../../utils/formBuilder"

export interface RouteFormData {
  name: string;
}

export const getRouteFormFields = (
  formData: RouteFormData,
  setFormData: (data: RouteFormData) => void
) => {
  const field = createFieldBuilder(formData, setFormData);
  return [
    field("name", {
      label: "Nome da Rota",
      type: "text",
      placeholder: "Ex: MAMBO - SP",
      required: true,
    }),
  ];
};
