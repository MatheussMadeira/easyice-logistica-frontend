
import type { Vehicle } from "../../Admin/Vehicles/columns";
import type { Field } from "../../../components/Modal";

export interface OSFormData {
  tipo: string;
  veiculoId: string;
  executorId: string;
  prioridade: string;
  descricao: string;
}

export const DEFAULT_OS_FORM: OSFormData = {
  tipo: "CORRETIVA",
  veiculoId: "",
  executorId: "",
  prioridade: "NORMAL",
  descricao: "",
};
export const getOSFormFieldsDriver = (
  formData: OSFormData,
  setFormData: (d: OSFormData) => void,
  vehicles: Vehicle[],
  maintenanceItems: { _id: string; description: string; vehicleId: any }[]
): Field[] => [
  {
    name: "veiculoId",
    label: "Veículo",
    type: "select",
    value: formData.veiculoId,
    required: true,
    options: vehicles.map((v) => ({
      label: `${v.plate} — ${v.vehicleModel}`,
      value: v._id,
    })),
    onChange: (v) => setFormData({ ...formData, veiculoId: v, descricao: "" }),
  },
  {
    name: "tipo",
    label: "Tipo de OS",
    type: "select",
    value: formData.tipo,
    required: true,
    options: [
      { label: "Corretiva — Problema a resolver", value: "CORRETIVA" },
      { label: "Preventiva — Manutenção programada", value: "PREVENTIVA" },
    ],
    onChange: (v) => setFormData({ ...formData, tipo: v, descricao: "" }),
  },
  {
    name: "prioridade",
    label: "Prioridade",
    type: "select",
    value: formData.prioridade,
    required: true,
    options: [
      { label: "Normal", value: "NORMAL" },
      { label: "Alta", value: "ALTA" },
      { label: "Emergência", value: "EMERGENCIA" },
    ],
    onChange: (v) => setFormData({ ...formData, prioridade: v }),
  },
  ...(formData.tipo === "PREVENTIVA"
    ? formData.veiculoId
      ? [
          {
            name: "descricao",
            label: "Manutenção Preventiva",
            type: "select",
            value: formData.descricao,
            required: true,
            options: maintenanceItems
              .filter(
                (m) =>
                  String(m.vehicleId?._id ?? m.vehicleId) === formData.veiculoId
              )
              .map((m) => ({ label: m.description, value: m.description })),
            onChange: (v: string) => setFormData({ ...formData, descricao: v }),
          },
        ]
      : [
          {
            name: "descricao",
            label: "Manutenção Preventiva",
            type: "select",
            value: "",
            disabled: true,
            options: [{ label: "Selecione um veículo primeiro", value: "" }],
            onChange: () => {},
          },
        ]
    : [
        {
          name: "descricao",
          label: "Descrição do Problema",
          type: "textarea",
          value: formData.descricao,
          required: true,
          placeholder: "Descreva o que precisa ser feito...",
          onChange: (v: string) => setFormData({ ...formData, descricao: v }),
        },
      ]),
];
