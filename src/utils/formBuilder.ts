import type { Field } from "../components/Modal";

export function createFieldBuilder<TFormData>(
  formData: TFormData,
  setFormData: (data: TFormData) => void
) {
  return (
    key: keyof TFormData & string,
    config: Omit<Field, "name" | "value" | "onChange">,
    transform?: (val: string) => string 
  ): Field => ({
    name: key,
    value: formData[key] as string | number,
    onChange: (val: string) =>
      setFormData({ ...formData, [key]: transform ? transform(val) : val }),
    ...config,
  });
}
