import type { ReactNode, FormEvent } from "react";
import { X, Camera } from "lucide-react";
import * as S from "./styles";
import { DatePicker, Select, ConfigProvider, theme as antdTheme } from "antd";
import ptBR from "antd/lib/locale/pt_BR";
import dayjs from "dayjs";
import "dayjs/locale/pt-br";
import { useTheme } from "styled-components";

export interface Field {
  name: string;
  label: string;
  type: string;
  value: any;
  onChange: (value: any) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  step?: string;
  halfWidth?: boolean;
  accept?: string;
  options?: { label: string; value: string }[];
}

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  onSubmit: (e: FormEvent) => void;
  submitText?: string;
  cancelText?: string;
  fields?: Field[];
  children?: ReactNode;
}

export function Modal({
  isOpen,
  onClose,
  title,
  onSubmit,
  submitText,
  cancelText,
  fields,
  children,
}: ModalProps) {
  if (!isOpen) return null;
  const theme = useTheme();

  return (
    <S.Overlay onClick={onClose}>
      <ConfigProvider
        locale={ptBR}
        theme={{
          algorithm: antdTheme.darkAlgorithm,
          token: {
            colorPrimary: theme.colors.primary,
            colorBgContainer: theme.colors.background,
            colorBorder: theme.colors.border,
            colorText: theme.colors.text,
            colorTextPlaceholder: theme.colors.textMuted,
            colorBgElevated: theme.colors.surface,
            colorPrimaryHover: theme.colors.primaryHover,
            borderRadius: 8,
            fontFamily: theme.font,
          },
        }}
      >
        <S.Container onClick={(e) => e.stopPropagation()}>
          <S.Header>
            <h2>{title}</h2>
            <button type="button" onClick={onClose} aria-label="Fechar modal">
              <X size={20} />
            </button>
          </S.Header>

          <S.Form onSubmit={onSubmit}>
            <S.Content>
              {fields &&
                fields.map((field) => (
                  <S.InputGroup key={field.name} $halfWidth={field.halfWidth}>
                    <label>{field.label}</label>

                    {field.type === "date" ? (
                      <DatePicker
                        className="antd-datepicker"
                        format="DD/MM/YYYY"
                        placeholder={field.placeholder || "Selecionar data"}
                        disabled={field.disabled}
                        style={{ width: "100%", height: "45px" }}
                        value={
                          field.value && dayjs(field.value).isValid()
                            ? dayjs(field.value)
                            : null
                        }
                        onChange={(date) =>
                          field.onChange(date ? date.toISOString() : "")
                        }
                        getPopupContainer={(trigger) => trigger.parentElement!}
                      />
                    ) : field.type === "select" ? (
                      <Select
                        style={{ width: "100%", height: "45px" }}
                        value={field.value || undefined}
                        placeholder="Selecione..."
                        disabled={field.disabled}
                        onChange={(value) => field.onChange(value)}
                        options={field.options?.map((opt) => ({
                          label: opt.label,
                          value: opt.value,
                        }))}
                        getPopupContainer={(trigger) => trigger.parentElement!}
                      />
                    ) : field.type === "file" ? (
                      <S.FileInputLabel
                        $hasFile={!!field.value}
                        htmlFor={field.name}
                      >
                        <Camera size={18} />
                        <span>
                          {field.value instanceof File
                            ? field.value.name
                            : "Toque para tirar foto ou anexar arquivo"}
                        </span>
                        <input
                          id={field.name}
                          type="file"
                          accept={field.accept || "image/*"}
                          capture="environment"
                          onChange={(e) =>
                            field.onChange(e.target.files?.[0] ?? null)
                          }
                        />
                      </S.FileInputLabel>
                    ) : (
                      <input
                        type={field.type}
                        value={field.value}
                        onChange={(e) => field.onChange(e.target.value)}
                        placeholder={field.placeholder}
                        required={field.required}
                        disabled={field.disabled}
                        step={field.step}
                      />
                    )}
                  </S.InputGroup>
                ))}

              {children}
            </S.Content>

            {(cancelText || submitText) && (
              <S.Footer>
                {cancelText && (
                  <button
                    type="button"
                    className="btn-cancel"
                    onClick={onClose}
                  >
                    {cancelText}
                  </button>
                )}
                {submitText && (
                  <button type="submit" className="btn-submit">
                    {submitText}
                  </button>
                )}
              </S.Footer>
            )}
          </S.Form>
        </S.Container>
      </ConfigProvider>
    </S.Overlay>
  );
}
