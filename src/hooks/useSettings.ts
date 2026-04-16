import { useState } from "react";
import { api } from "../services/api";
import { Toast } from "../utils/toast";
import { useAuth } from "../contexts/AuthContext";

export function useSettings() {
  const { updateUserData } = useAuth();
  const [loading, setLoading] = useState(false);

  const updateProfile = async (data: { name: string; phone: string }) => {
    setLoading(true);
    try {
      const { data: updated } = await api.put("/profile", data);
      updateUserData({ name: updated.name, phone: updated.phone });
      Toast.fire({ icon: "success", title: "Perfil atualizado!" });
    } catch (err: any) {
      Toast.fire({
        icon: "error",
        title: err.response?.data?.error || "Erro ao atualizar perfil.",
      });
    } finally {
      setLoading(false);
    }
  };

  const updateNotifications = async (prefs: {
    maintenanceAlert: boolean;
    newLogAlert: boolean;
    weeklyReport: boolean;
  }) => {
    setLoading(true);
    try {
      await api.patch("/profile/notifications", {
        notificationPreferences: prefs,
      });
      updateUserData({ notificationPreferences: prefs });
      Toast.fire({ icon: "success", title: "Preferências salvas!" });
    } catch (err: any) {
      Toast.fire({
        icon: "error",
        title: err.response?.data?.error || "Erro ao salvar preferências.",
      });
    } finally {
      setLoading(false);
    }
  };

  const updatePassword = async (
    currentPassword: string,
    newPassword: string,
    confirmPassword: string
  ): Promise<boolean> => {
    if (newPassword !== confirmPassword) {
      Toast.fire({ icon: "error", title: "As senhas não coincidem." });
      return false;
    }
    if (newPassword.length < 6) {
      Toast.fire({
        icon: "error",
        title: "A senha deve ter pelo menos 6 caracteres.",
      });
      return false;
    }
    setLoading(true);
    try {
      await api.patch("/profile/password", { currentPassword, newPassword });
      Toast.fire({ icon: "success", title: "Senha alterada com sucesso!" });
      return true;
    } catch (err: any) {
      Toast.fire({
        icon: "error",
        title: err.response?.data?.error || "Erro ao alterar senha.",
      });
      return false;
    } finally {
      setLoading(false);
    }
  };

  return { loading, updateProfile, updateNotifications, updatePassword };
}
