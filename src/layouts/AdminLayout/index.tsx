import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import { Sidebar } from "../../components/Sidebar";
import { ADMIN_MENU } from "../../utils/navigation";
import * as S from "../../styles/layoutsStyles";
import { useNotifications } from "../../contexts/NotificationContext";

export function AdminLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { openDiaries, maintenance, cnhCount } = useNotifications();

  const menuWithBadges = ADMIN_MENU.map((item) => {
    if (item.path === "/admin/diaries" && openDiaries > 0)
      return { ...item, badge: openDiaries };
    if (item.path === "/admin/vehicles" && maintenance > 0)
      return { ...item, badge: maintenance };
    if (item.path === "/admin/drivers" && cnhCount > 0)
      return { ...item, badge: cnhCount };
    return item;
  });
  return (
    <S.Wrapper>
      <Sidebar
        menuItems={menuWithBadges}
        role="ADMIN"
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <S.MainContent>
        <S.MobileHeader>
          <button onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </S.MobileHeader>

        <S.ContentWrapper>
          <Outlet />
        </S.ContentWrapper>
      </S.MainContent>

      {isMobileMenuOpen && (
        <S.Overlay onClick={() => setIsMobileMenuOpen(false)} />
      )}
    </S.Wrapper>
  );
}
