import type { ElementType } from "react";
import * as S from "./styles";

interface KPICardProps {
  title: string;
  value: string | number;
  icon: ElementType;
  iconColor?: "blue" | "green" | "orange" | "purple";
  trendText?: string;
  trendType?: "positive" | "negative" | "neutral";
}

export function KPICard({
  title,
  value,
  icon: Icon,
  iconColor = "blue",
  trendText,
  trendType = "neutral",
}: KPICardProps) {
  return (
    <S.Container>
      <div className="header">
        <span>{title}</span>
        <div className={`icon-wrapper ${iconColor}`}>
          <Icon size={20} />
        </div>
      </div>

      <h3>{value}</h3>

      {trendText && <p className={`trend ${trendType}`}>{trendText}</p>}
    </S.Container>
  );
}
