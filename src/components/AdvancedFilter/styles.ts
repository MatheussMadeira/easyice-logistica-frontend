import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.75);
  z-index: 1000;
  display: flex;
  flex-direction: column;
`;

export const Panel = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  width: 100%;
  max-height: 75vh;
  display: flex;
  flex-direction: column;
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 14px 24px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  flex-shrink: 0;
`;

export const Title = styled.span`
  font-size: 12px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  text-transform: uppercase;
  letter-spacing: 0.1em;
  white-space: nowrap;
`;

export const SearchInput = styled.input`
  flex: 1;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  padding: 8px 16px;
  color: ${({ theme }) => theme.colors.text};
  font-size: 14px;
  font-family: ${({ theme }) => theme.font};
  outline: none;
  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }
  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
  }
`;

export const CloseBtn = styled.button`
  background: none;
  border: none;
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;
  display: flex;
  align-items: center;
  padding: 4px;
  &:hover {
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const Body = styled.div`
  display: flex;
  overflow-x: auto;
  overflow-y: hidden;
  flex: 1;
  min-height: 0;
`;

export const Group = styled.div`
  min-width: 200px;
  flex: 1;
  padding: 20px 24px;
  border-right: 1px solid ${({ theme }) => theme.colors.border};
  overflow-y: auto;
  &:last-child {
    border-right: none;
  }
`;

export const GroupLabel = styled.div`
  font-size: 11px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 14px;
`;

export const OptionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const Chip = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  background: ${({ $active }) =>
    $active ? "rgba(59,130,246,0.1)" : "transparent"};
  border: 1px solid
    ${({ $active, theme }) => ($active ? theme.colors.primary : "transparent")};
  border-radius: 8px;
  padding: 7px 12px;
  color: ${({ $active, theme }) =>
    $active ? theme.colors.primary : theme.colors.text};
  font-size: 13px;
  font-weight: ${({ $active }) => ($active ? "600" : "400")};
  cursor: pointer;
  text-align: left;
  font-family: ${({ theme }) => theme.font};
  transition: all 0.15s;
  &:hover {
    background: rgba(59, 130, 246, 0.08);
    border-color: rgba(59, 130, 246, 0.3);
  }
`;

export const Avatar = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  font-size: 9px;
  font-weight: 700;
  flex-shrink: 0;
`;

export const Footer = styled.div`
  padding: 12px 24px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;
`;

export const ClearBtn = styled.button`
  background: none;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  padding: 8px 20px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 13px;
  cursor: pointer;
  font-family: ${({ theme }) => theme.font};
  transition: all 0.15s;
  &:hover {
    border-color: #ef4444;
    color: #ef4444;
  }
`;
