import { AppThemeProvider } from "./contexts/ThemeContext"; // 👈
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { AppRoutes } from "./routes";
import { GlobalStyle } from "./styles/globalStyles";
import { NotificationProvider } from "./contexts/NotificationContext";

export function App() {
  return (
    <AppThemeProvider>
      <GlobalStyle />
      <BrowserRouter>
        <AuthProvider>
          <NotificationProvider>
            <AppRoutes />
          </NotificationProvider>
        </AuthProvider>
      </BrowserRouter>
    </AppThemeProvider>
  );
}
