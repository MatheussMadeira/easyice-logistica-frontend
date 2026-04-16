import { Routes, Route, Navigate } from "react-router-dom";
import { useContext } from "react";
import { PrivateRoute } from "./PrivateRoute";
import { AuthContext } from "../contexts/AuthContext";
import { Login } from "../pages/Login";
import { AdminLayout } from "../layouts/AdminLayout";
import { AdminDashboard } from "../pages/Admin/Dashboard";
import { DriversPage } from "../pages/Admin/Drivers";
import { VehiclesPage } from "../pages/Admin/Vehicles";
import { LogsPage } from "../pages/Admin/Logs";
import { MaintenancesPage } from "../pages/Admin/Maintenances";
import { SettingsPage } from "../pages/Admin/Settings";
import { RoutesPage } from "../pages/Admin/Routes";
import { OperationalExpensesPage } from "../pages/Admin/OperationalExpense/index";
import { FinancialReportPage } from "../pages/Admin/FinancialReport";
import { CobliExportPage } from "../pages/Admin/Cobli/index";

import { DriverLayout } from "../layouts/DriversLayout/index";
import { DriverDashboard } from "../pages/Drivers/Dashboard/index";
import { DriverHistory } from "../pages/Drivers/History/index";
import { DriverProfile } from "../pages/Drivers/Profile/index";
import { OSAdminPage } from "../pages/Admin/OS/index";
import { OSDriverPage } from "../pages/Drivers/OS/index";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/" element={<TrafficControl />} />

      <Route
        path="/admin"
        element={
          <PrivateRoute role="ADMIN">
            <AdminLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="drivers" element={<DriversPage />} />
        <Route path="vehicles" element={<VehiclesPage />} />
        <Route path="routes" element={<RoutesPage />} />
        <Route path="diaries" element={<LogsPage />} />
        <Route path="maintenance" element={<MaintenancesPage />} />
        <Route path="os" element={<OSAdminPage />} />
        <Route
          path="operational-expenses"
          element={<OperationalExpensesPage />}
        />
        <Route path="financial-report" element={<FinancialReportPage />} />
        <Route path="cobli-export" element={<CobliExportPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>

      <Route
        path="/driver"
        element={
          <PrivateRoute role="DRIVER">
            <DriverLayout />
          </PrivateRoute>
        }
      >
        <Route index element={<DriverDashboard />} />
        <Route path="history" element={<DriverHistory />} />
        <Route path="profile" element={<DriverProfile />} />
        <Route path="os" element={<OSDriverPage />} />
      </Route>

      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
}

function TrafficControl() {
  const { signed, user } = useContext(AuthContext);

  if (!signed) return <Navigate to="/login" />;

  return user?.role === "ADMIN" ? (
    <Navigate to="/admin" />
  ) : (
    <Navigate to="/driver" />
  );
}
