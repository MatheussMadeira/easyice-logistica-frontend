import { createContext, useState, useContext } from "react";
import type { ReactNode } from "react";
import { Toast } from "../utils/toast";
import { api } from "../services/api";

interface User {
  _id: string; 
  name: string;
  phone: string;
  role: "ADMIN" | "DRIVER";
  notificationPreferences?: {
    maintenanceAlert: boolean;
    newLogAlert: boolean;
    weeklyReport: boolean;
  };
}

interface SignInCredentials {
  phone: string;
  password: string;
}

interface AuthContextData {
  user: User | null;
  signed: boolean;
  signIn(credentials: SignInCredentials): Promise<void>;
  signOut(): void;
  updateUserData(data: Partial<User>): void;
}

export const AuthContext = createContext<AuthContextData>(
  {} as AuthContextData
);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("@EasyIce:user");
    return stored ? JSON.parse(stored) : null;
  });
  function updateUserData(data: Partial<User>) {
    const updated = { ...user!, ...data };
    localStorage.setItem("@EasyIce:user", JSON.stringify(updated));
    setUser(updated);
  }

  async function signIn({ phone, password }: SignInCredentials) {
    try {
      const { data } = await api.post("/auth/login", { phone, password });
      const { token, user: userData } = data;

      localStorage.setItem("@EasyIce:token", token);
      localStorage.setItem("@EasyIce:user", JSON.stringify(userData));
      setUser(userData);

      Toast.fire({ icon: "success", title: `Bem-vindo, ${userData.name}!` });
    } catch (error: any) {
      Toast.fire({
        icon: "error",
        title: error.response?.data?.error || "Erro na autenticação",
      });
      throw error;
    }
  }

  function signOut() {
    localStorage.removeItem("@EasyIce:token");
    localStorage.removeItem("@EasyIce:user");
    setUser(null);
  }

  return (
    <AuthContext.Provider
      value={{ signed: !!user, user, signIn, signOut, updateUserData }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context)
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  return context;
}
