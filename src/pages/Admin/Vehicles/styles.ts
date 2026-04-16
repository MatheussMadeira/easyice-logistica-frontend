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

export const HeaderActions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: stretch;

    button {
      width: 100%;
      justify-content: center;
    }
  }
`;

/* ── Stats ─────────────────────────────── */

export const StatsRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 400px) {
    grid-template-columns: 1fr;
  }
`;

export const StatCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  transition: border-color 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
  }

  span {
    font-size: 11.5px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }

  strong {
    font-size: 26px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
    line-height: 1.1;
  }
`;

/* ── Tabela ─────────────────────────────── */

export const ContentBox = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  overflow: hidden;
`;

export const Toolbar = styled.div`
  padding: 16px 24px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  @media (max-width: 640px) {
    padding: 12px 16px;
  }
`;

export const SearchInput = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: 10px 16px;
  border-radius: 8px;
  width: 100%;
  max-width: 420px;
  transition: border-color 0.2s;

  &:focus-within {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  svg {
    color: ${({ theme }) => theme.colors.textMuted};
    flex-shrink: 0;
  }

  input {
    background: transparent;
    border: none;
    color: ${({ theme }) => theme.colors.text};
    width: 100%;
    outline: none;
    font-size: 14px;
    font-family: ${({ theme }) => theme.font};

    &::placeholder {
      color: ${({ theme }) => theme.colors.textMuted};
    }
  }

  @media (max-width: 640px) {
    max-width: 100%;
  }
`;

export const TableWrapper = styled.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`;

/* ── Badge ──────────────────────────────── */

export const StatusBadge = styled.span<{ $status: string }>`
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  white-space: nowrap;

  ${({ $status }) => {
    switch ($status) {
      case "Disponível":
        return `background: rgba(16, 185, 129, 0.1); color: #10b981;`;
      case "Em Viagem":
        return `background: rgba(59, 130, 246, 0.1); color: #3b82f6;`;
      case "Em Manutenção":
        return `background: rgba(245, 158, 11, 0.1); color: #f59e0b;`;
      default:
        return `background: rgba(255, 255, 255, 0.1); color: #fff;`;
    }
  }}
`;
