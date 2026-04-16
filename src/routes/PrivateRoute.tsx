import { useContext } from "react";
import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

interface PrivateRouteProps {
  children: ReactNode;
  role?: "ADMIN" | "DRIVER";
}

export function PrivateRoute({ children, role }: PrivateRouteProps) {
  const { signed, user } = useContext(AuthContext);

  if (!signed) return <Navigate to="/login" />;

  if (role && user?.role !== role) {
    return <Navigate to={user?.role === "ADMIN" ? "/admin" : "/driver"} />;
  }

  return <>{children}</>; 
}
