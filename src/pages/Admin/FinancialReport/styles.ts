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
`;

export const FilterBtn = styled.button`
  display: flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  padding: 10px 18px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 14px;
  font-family: ${({ theme }) => theme.font};
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Badge = styled.span`
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 700;
  padding: 1px 8px;
`;

export const ActiveBar = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(59, 130, 246, 0.08);
  border: 1px solid rgba(59, 130, 246, 0.2);
  border-radius: 8px;
  padding: 8px 16px;
  font-size: 13px;
  color: #3b82f6;
  button {
    display: flex;
    align-items: center;
    gap: 6px;
    background: none;
    border: none;
    color: #3b82f6;
    cursor: pointer;
    font-size: 13px;
    font-family: ${({ theme }) => theme.font};
    &:hover {
      color: #ef4444;
    }
  }
`;

export const ContentBox = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  overflow: hidden;
`;

export const THeadOuter = styled.div`
  overflow: hidden;
  background: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const THead = styled.div`
  display: flex;
  min-width: max-content;
`;
export const TdStack = styled.div<{ $w: number }>`
  width: ${({ $w }) => $w}px;
  flex-shrink: 0;
  padding: 0 16px;
  display: flex;
  flex-direction: column;
  gap: 2px;
  justify-content: center;

  .amount {
    font-size: 13.5px;
    color: ${({ theme }) => theme.colors.text};
    white-space: nowrap;
  }

  .detail {
    font-size: 11px;
    color: ${({ theme }) => theme.colors.textMuted};
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 100%;
  }
`;
export const Th = styled.div<{ $w: number }>`
  width: ${({ $w }) => $w}px;
  flex-shrink: 0;
  padding: 12px 16px;
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.07em;
  white-space: nowrap;
`;

export const ScrollBody = styled.div`
  height: calc(100vh - 400px);
  min-height: 280px;
  overflow: auto;
  &::-webkit-scrollbar {
    width: 5px;
    height: 5px;
  }
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.border};
    border-radius: 3px;
  }
`;

export const TR = styled.div`
  display: flex;
  align-items: center;
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 52px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  min-width: max-content;
  transition: background 0.15s;
  &:hover {
    background: ${({ theme }) => theme.colors.background};
  }
`;

export const Td = styled.div<{ $w: number }>`
  width: ${({ $w }) => $w}px;
  flex-shrink: 0;
  padding: 0 16px;
  font-size: 13.5px;
  color: ${({ theme }) => theme.colors.text};
  white-space: nowrap;
`;

export const Empty = styled.div`
  padding: 56px;
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 14px;
`;

export const SummaryRow = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  border-top: 2px solid ${({ theme }) => theme.colors.border};
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const SummaryItem = styled.div`
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 4px;
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  &:last-child {
    border-right: none;
  }
  span {
    font-size: 11px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
  strong {
    font-size: 18px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
  }
`;
