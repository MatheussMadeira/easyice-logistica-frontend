import { useState } from "react";
import { api } from "../services/api";
import { Toast } from "../utils/toast";
import { useAuth } from "../contexts/AuthContext";

export function useProfile() {
  const { updateUserData } = useAuth();
  const [loading, setLoading] = useState(false);

  const updateProfile = async (name: string) => {
    setLoading(true);
    try {
      const { data } = await api.put("/profile", { name });
      updateUserData({ name: data.name });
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

  const changePassword = async (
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
        title: "A nova senha deve ter pelo menos 6 caracteres.",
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

  return { loading, updateProfile, changePassword };
}
