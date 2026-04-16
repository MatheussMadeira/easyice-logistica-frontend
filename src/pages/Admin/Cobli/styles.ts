import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
from { opacity: 0; transform: translateY(12px); }
to   { opacity: 1; transform: translateY(0); }
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  animation: ${fadeIn} 0.35s ease-out;
`;

export const InfoBanner = styled.div`
  background: rgba(59, 130, 246, 0.08);
  border: 1px solid rgba(59, 130, 246, 0.2);
  border-radius: 10px;
  padding: 14px 20px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.6;
  strong {
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const CardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

export const ExportCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 16px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  transition: border-color 0.2s;
  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
  }
`;

export const CardIcon = styled.div<{ $color: string }>`
  width: 56px;
  height: 56px;
  border-radius: 14px;
  background: ${({ $color }) => `${$color}20`};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ $color }) => $color};
`;

export const CardInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 1;
  h3 {
    font-size: 18px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
    margin: 0;
  }
  p {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.textMuted};
    margin: 0;
  }
`;

export const PendingCount = styled.span<{ $hasData: boolean }>`
  font-size: 13px;
  font-weight: 600;
  color: ${({ $hasData }) => ($hasData ? "#f59e0b" : "#10b981")};
  margin-top: 4px;
`;

export const ExportBtn = styled.button<{ $hasData: boolean }>`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: ${({ $hasData, theme }) =>
    $hasData ? theme.colors.primary : theme.colors.border};
  color: white;
  border: none;
  border-radius: 10px;
  padding: 12px 20px;
  font-size: 14px;
  font-weight: 600;
  font-family: ${({ theme }) => theme.font};
  cursor: ${({ $hasData }) => ($hasData ? "pointer" : "not-allowed")};
  opacity: ${({ $hasData }) => ($hasData ? 1 : 0.5)};
  transition: all 0.2s;
  &:hover:not(:disabled) {
    opacity: 0.85;
  }
`;
