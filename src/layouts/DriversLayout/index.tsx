import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu, AlertTriangle } from "lucide-react";
import { Sidebar } from "../../components/Sidebar";
import { DRIVER_MENU } from "../../utils/navigation";
import { useNotifications } from "../../contexts/NotificationContext"; // 👈
import * as S from "../../styles/layoutsStyles";

export function DriverLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { maintenanceVehicles } = useNotifications(); // 👈

  return (
    <S.Wrapper>
      <Sidebar
        menuItems={DRIVER_MENU}
        role="DRIVER"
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
          {maintenanceVehicles.length > 0 && (
            <S.AlertBanner>
              <div className="icon">
                <AlertTriangle size={24} />
              </div>
              <div className="content">
                <strong>Veículo(s) em Manutenção: </strong>
                <span>
                  {maintenanceVehicles.map((v) => v.plate).join(", ")} —
                  indisponível(is) para novas viagens.
                </span>
              </div>
            </S.AlertBanner>
          )}

          <Outlet />
        </S.ContentWrapper>
      </S.MainContent>

      {isMobileMenuOpen && (
        <S.Overlay onClick={() => setIsMobileMenuOpen(false)} />
      )}
    </S.Wrapper>
  );
}
