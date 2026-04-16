import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
from { opacity: 0; transform: translateY(12px); }
to   { opacity: 1; transform: translateY(0); }
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 24px;
  animation: ${fadeIn} 0.35s ease-out;
`;

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 16px;
  padding: 32px;
  width: 100%;
  max-width: 1200px;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

/* ── Avatar ── */
export const AvatarSection = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
`;

export const Avatar = styled.div`
  width: 72px;
  height: 72px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  font-weight: 700;
  color: white;
`;

export const AvatarName = styled.h2`
  font-size: 20px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
  text-align: center;
`;

export const RoleBadge = styled.span`
  background: rgba(59, 130, 246, 0.1);
  color: #3b82f6;
  border: 1px solid rgba(59, 130, 246, 0.2);
  border-radius: 999px;
  padding: 4px 14px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.05em;
`;

/* ── Divider ── */
export const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  margin: 0;
`;

/* ── Section title ── */
export const SectionTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;

  svg {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  span {
    font-size: 13px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
`;

/* ── Inputs ── */
export const InputBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 12px;

  label {
    font-size: 11.5px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  input {
    background: ${({ theme }) => theme.colors.background};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 8px;
    padding: 10px 14px;
    color: ${({ theme }) => theme.colors.text};
    font-size: 14px;
    font-family: ${({ theme }) => theme.font};
    transition: border-color 0.2s;
    outline: none;

    &:focus {
      border-color: ${({ theme }) => theme.colors.primary};
    }
    &:disabled {
      opacity: 0.4;
      cursor: not-allowed;
    }
  }

  small {
    font-size: 11px;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

export const ActionRow = styled.div`
  display: flex;
  justify-content: flex-end;
`;

export const Btn = styled.button<{ $variant?: "danger" | "primary" }>`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({ $variant, theme }) =>
    $variant === "danger" ? theme.colors.danger : theme.colors.primary};
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 13.5px;
  font-weight: 500;
  font-family: ${({ theme }) => theme.font};
  cursor: pointer;
  transition: opacity 0.2s;
  width: 100%;
  justify-content: center;

  &:hover {
    opacity: 0.9;
  }
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
