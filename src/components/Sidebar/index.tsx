import { NavLink } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";
import { ThemeToggle } from "../ThemeToogle/index";
import * as S from "./styles";

interface MenuItem {
  label: string;
  path: string;
  icon: React.ElementType;
  badge?: number;
}

interface SidebarProps {
  menuItems: MenuItem[];
  role: "ADMIN" | "DRIVER";
  isOpen?: boolean;
  onClose?: () => void;
}

export function Sidebar({
  menuItems,
  role,
  isOpen = false,
  onClose,
}: SidebarProps) {
  const { signOut } = useAuth();

  return (
    <S.Container className={isOpen ? "open" : ""}>
      <S.Brand>
        <span>
          {role === "ADMIN" ? "Painel Gestor" : "Portal do Motorista"}
        </span>
        <S.ThemeRow>
          <ThemeToggle />
        </S.ThemeRow>
      </S.Brand>

      <S.Nav>
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <S.MenuItem key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) => (isActive ? "active" : "")}
                end
                onClick={onClose}
              >
                <Icon size={20} />
                <span>{item.label}</span>
                {item.badge ? <S.Badge>{item.badge}</S.Badge> : null}
              </NavLink>
            </S.MenuItem>
          );
        })}
      </S.Nav>

      <S.Footer>
        <button onClick={signOut}>
          <LogOut size={20} />
          <span>Sair do Sistema</span>
        </button>
      </S.Footer>
    </S.Container>
  );
}
