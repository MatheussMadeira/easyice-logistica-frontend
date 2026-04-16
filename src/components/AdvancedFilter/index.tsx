import { X } from "lucide-react";
import { DatePicker, ConfigProvider, theme as antdTheme } from "antd";
import ptBR from "antd/lib/locale/pt_BR";
import dayjs from "dayjs";
import { useTheme } from "styled-components";
import type { AdvancedFilterProps } from "./types";
import * as S from "./styles";

const { RangePicker } = DatePicker;

export function AdvancedFilter({
  isOpen,
  onClose,
  title = "FILTROS AVANÇADOS",
  groups,
  values,
  onChange,
  onClear,
  searchPlaceholder = "Pesquisar...",
  searchValue = "",
  onSearchChange,
}: AdvancedFilterProps) {
  if (!isOpen) return null;

  const theme = useTheme();

  const handleToggle = (key: string, value: string) => {
    const current: string[] = values[key] ?? [];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onChange({ ...values, [key]: next });
  };

  const handleDateChange = (key: string, dates: any) => {
    if (!dates) return onChange({ ...values, [key]: null });
    onChange({
      ...values,
      [key]: {
        from: dates[0]?.toISOString() ?? null,
        to: dates[1]?.toISOString() ?? null,
      },
    });
  };

  const hasActive = groups.some((g) => {
    const v = values[g.key];
    if (!v) return false;
    if (Array.isArray(v)) return v.length > 0;
    if (typeof v === "object") return v?.from || v?.to;
    return false;
  });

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
            borderRadius: 8,
            fontFamily: theme.font,
          },
        }}
      >
        <S.Panel onClick={(e) => e.stopPropagation()}>
          {/* Header */}
          <S.Header>
            <S.Title>{title}</S.Title>
            {onSearchChange && (
              <S.SearchInput
                placeholder={searchPlaceholder}
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
              />
            )}
            <S.CloseBtn onClick={onClose}>
              <X size={20} />
            </S.CloseBtn>
          </S.Header>

          {/* Filter groups */}
          <S.Body>
            {groups.map((group) => (
              <S.Group key={group.key}>
                <S.GroupLabel>{group.label}</S.GroupLabel>

                {group.type === "daterange" && (
                  <RangePicker
                    style={{ width: "100%" }}
                    format="DD/MM/YYYY"
                    placeholder={["Início", "Fim"]}
                    value={
                      values[group.key]?.from
                        ? [
                            dayjs(values[group.key].from),
                            dayjs(values[group.key].to),
                          ]
                        : null
                    }
                    onChange={(dates) => handleDateChange(group.key, dates)}
                    getPopupContainer={(t) => t.parentElement!}
                  />
                )}

                {group.type === "multiselect" && (
                  <S.OptionList>
                    {group.options?.map((opt) => {
                      const active = (values[group.key] ?? []).includes(
                        opt.value
                      );
                      return (
                        <S.Chip
                          key={opt.value}
                          $active={active}
                          onClick={() => handleToggle(group.key, opt.value)}
                        >
                          {active && (
                            <S.Avatar>
                              {opt.label.substring(0, 2).toUpperCase()}
                            </S.Avatar>
                          )}
                          {opt.label}
                        </S.Chip>
                      );
                    })}
                  </S.OptionList>
                )}
              </S.Group>
            ))}
          </S.Body>

          {hasActive && (
            <S.Footer>
              <S.ClearBtn onClick={onClear}>Limpar Filtros</S.ClearBtn>
            </S.Footer>
          )}
        </S.Panel>
      </ConfigProvider>
    </S.Overlay>
  );
}
