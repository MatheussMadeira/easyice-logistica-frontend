import { Edit2, Trash2 } from "lucide-react";
import type { ReactNode } from "react";
import styled from "styled-components";
import type { Column } from "../components/Table";
import { ActionButton } from "../components/Table/ActionButtons";

const Badge = styled.span<{ $bgColor: string; $textColor: string }>`
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${(props) => props.$bgColor};
  color: ${(props) => props.$textColor};
`;

export const createBadgeRenderer = <T extends string>(
  map: Record<T, { label: string; bgColor: string; textColor: string }>
) => {
  return (value: T) => {
    const config = map[value];
    if (!config)
      return (
        <Badge $bgColor="rgba(255,255,255,0.1)" $textColor="#fff">
          {value}
        </Badge>
      );
    return (
      <Badge $bgColor={config.bgColor} $textColor={config.textColor}>
        {config.label}
      </Badge>
    );
  };
};

export const renderKm = (value: number) =>
  `${value.toLocaleString("pt-BR")} km`;

export const renderCurrency = (value: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(
    value
  );

interface SecondaryActionConfig<T> {
  icon: ReactNode | ((row: T) => ReactNode);
  title: string | ((row: T) => string);
  className: string | ((row: T) => string);
}

export const createActionsColumn = <T,>(
  onEdit: (row: T) => void,
  onSecondary: (row: T) => void,
  secondaryConfig?: SecondaryActionConfig<T>
): Column<T> => ({
  key: "actions",
  label: "Ações",
  render: (row: T) => {
    const icon =
      typeof secondaryConfig?.icon === "function"
        ? secondaryConfig.icon(row)
        : secondaryConfig?.icon ?? <Trash2 size={18} />;
    const title =
      typeof secondaryConfig?.title === "function"
        ? secondaryConfig.title(row)
        : secondaryConfig?.title ?? "Excluir";
    const className =
      typeof secondaryConfig?.className === "function"
        ? secondaryConfig.className(row)
        : secondaryConfig?.className ?? "delete";

    return (
      <div style={{ display: "flex", gap: "8px" }}>
        <ActionButton
          className="edit"
          title="Editar"
          onClick={() => onEdit(row)}
        >
          <Edit2 size={18} />
        </ActionButton>
        <ActionButton
          className={className}
          title={title}
          onClick={() => onSecondary(row)}
        >
          {icon}
        </ActionButton>
      </div>
    );
  },
});
