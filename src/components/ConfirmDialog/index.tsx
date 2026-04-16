import { AlertTriangle, CheckCircle } from "lucide-react";
import * as S from "./styles";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  variant?: "danger" | "warning";
}

export function ConfirmDialog({
  isOpen,
  title,
  description,
  onConfirm,
  onCancel,
  confirmText = "Excluir",
  variant = "danger",
}: ConfirmDialogProps) {
  if (!isOpen) return null;
  const Icon = variant === "warning" ? CheckCircle : AlertTriangle;
  return (
    <S.Overlay onClick={onCancel}>
      <S.Container onClick={(e) => e.stopPropagation()}>
        <S.IconWrapper $variant={variant}>
          <Icon size={24} />
        </S.IconWrapper>

        <S.Content>
          <h3>{title}</h3>
          <p>{description}</p>
        </S.Content>

        <S.Actions>
          <button className="btn-cancel" onClick={onCancel}>
            Cancelar
          </button>
          <button className={`btn-confirm ${variant}`} onClick={onConfirm}>
            {confirmText}
          </button>
        </S.Actions>
      </S.Container>
    </S.Overlay>
  );
}
