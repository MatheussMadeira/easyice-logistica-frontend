import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
from { opacity: 0; transform: translateY(8px); }
to   { opacity: 1; transform: translateY(0); }
`;

export const Tabs = styled.div`
  display: flex;
  gap: 4px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  padding: 4px;
  width: fit-content;
`;

export const Tab = styled.button<{ $active: boolean }>`
  background: ${({ $active, theme }) =>
    $active ? theme.colors.primary : "transparent"};
  color: ${({ $active, theme }) => ($active ? "#fff" : theme.colors.textMuted)};
  border: none;
  border-radius: 7px;
  padding: 8px 20px;
  font-size: 13.5px;
  font-weight: 500;
  font-family: ${({ theme }) => theme.font};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    color: ${({ $active, theme }) => ($active ? "#fff" : theme.colors.text)};
  }
`;

export const TabContent = styled.div`
  animation: ${fadeIn} 0.25s ease-out;
`;
