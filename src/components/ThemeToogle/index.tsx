import { Sun, Moon } from "lucide-react";
import { useAppTheme } from "../../contexts/ThemeContext";
import styled from "styled-components";

export function ThemeToggle() {
  const { isDark, toggleTheme } = useAppTheme();

  return (
    <Button onClick={toggleTheme} title={isDark ? "Modo claro" : "Modo escuro"}>
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </Button>
  );
}

const Button = styled.button`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;
  transition: all 0.2s;
  flex-shrink: 0;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    color: ${({ theme }) => theme.colors.primary};
  }
`;
