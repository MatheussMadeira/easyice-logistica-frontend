import { useState } from "react";
import { User, Bell, Shield, Save, Lock } from "lucide-react";
import { PageHeader } from "../../../components/PageHeader";
import { useAuth } from "../../../contexts/AuthContext";
import { useSettings } from "../../../hooks/useSettings";
import * as S from "./styles";

export function SettingsPage() {
  const { user } = useAuth();
  const { loading, updateProfile, updateNotifications, updatePassword } =
    useSettings();

  // ── Perfil — pré-preenchido com dados do AuthContext ──
  const [profile, setProfile] = useState({
    name: user?.name ?? "",
    phone: user?.phone ?? "",
  });

  // ── Notificações — pré-preenchido com preferências salvas ──
  const [notifications, setNotifications] = useState({
    maintenanceAlert: user?.notificationPreferences?.maintenanceAlert ?? true,
    newLogAlert: user?.notificationPreferences?.newLogAlert ?? true,
    weeklyReport: user?.notificationPreferences?.weeklyReport ?? false,
  });

  // ── Modal de senha ──
  const [passwordModal, setPasswordModal] = useState(false);
  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });
  const toggle = (key: keyof typeof notifications) => {
    const updated = { ...notifications, [key]: !notifications[key] };
    setNotifications(updated);
    updateNotifications(updated); // salva automaticamente ao togglear
  };

  const handleSaveProfile = () => updateProfile(profile);

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await updatePassword(
      passwords.current,
      passwords.new,
      passwords.confirm
    );
    if (success) {
      setPasswordModal(false);
      setPasswords({ current: "", new: "", confirm: "" });
    }
  };

  return (
    <S.Container>
      <PageHeader
        title="Configurações"
        description="Gerencie suas informações pessoais e preferências do sistema EasyIce."
      />

      <S.SettingsGrid>
        {/* ── Perfil ── */}
        <S.Card>
          <S.CardHeader>
            <S.IconBadge $color="#3b82f6">
              <User size={18} color="#3b82f6" />
            </S.IconBadge>
            <S.CardTitle>Meu Perfil</S.CardTitle>
          </S.CardHeader>
          <S.CardSubtitle>
            Atualize suas informações de contato e nome de exibição.
          </S.CardSubtitle>

          <S.FormGrid>
            <S.InputBlock>
              <label>Nome Completo</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) =>
                  setProfile({ ...profile, name: e.target.value })
                }
              />
            </S.InputBlock>
            <S.InputBlock>
              <label>Telefone</label>
              <input
                type="text"
                value={profile.phone}
                onChange={(e) =>
                  setProfile({ ...profile, phone: e.target.value })
                }
              />
            </S.InputBlock>
          </S.FormGrid>

          <S.ActionArea>
            <button
              className="btn-primary"
              onClick={handleSaveProfile}
              disabled={loading}
            >
              <Save size={16} />
              {loading ? "Salvando..." : "Salvar Alterações"}
            </button>
          </S.ActionArea>
        </S.Card>

        {/* ── Notificações ── */}
        <S.Card>
          <S.CardHeader>
            <S.IconBadge $color="#f59e0b">
              <Bell size={18} color="#f59e0b" />
            </S.IconBadge>
            <S.CardTitle>Notificações</S.CardTitle>
          </S.CardHeader>
          <S.CardSubtitle>
            Escolha quais alertas você deseja receber no painel.
          </S.CardSubtitle>

          <S.ToggleList>
            <S.ToggleRow onClick={() => toggle("maintenanceAlert")}>
              <S.ToggleInfo>
                <span>Manutenção de Veículos</span>
                <small>Alertar quando um veículo atingir a KM de revisão</small>
              </S.ToggleInfo>
              <S.ToggleSwitch $checked={notifications.maintenanceAlert} />
            </S.ToggleRow>

            <S.ToggleRow onClick={() => toggle("newLogAlert")}>
              <S.ToggleInfo>
                <span>Novos Diários</span>
                <small>Notificar novos diários de bordo enviados</small>
              </S.ToggleInfo>
              <S.ToggleSwitch $checked={notifications.newLogAlert} />
            </S.ToggleRow>

            <S.ToggleRow onClick={() => toggle("weeklyReport")}>
              <S.ToggleInfo>
                <span>Relatório Semanal</span>
                <small>Receber resumo semanal de operações</small>
              </S.ToggleInfo>
              <S.ToggleSwitch $checked={notifications.weeklyReport} />
            </S.ToggleRow>
          </S.ToggleList>
        </S.Card>

        {/* ── Segurança ── */}
        <S.Card>
          <S.CardHeader>
            <S.IconBadge $color="#ef4444">
              <Shield size={18} color="#ef4444" />
            </S.IconBadge>
            <S.CardTitle>Segurança</S.CardTitle>
          </S.CardHeader>
          <S.CardSubtitle>
            Mantenha sua conta segura alterando sua senha regularmente.
          </S.CardSubtitle>

          <S.SecurityButton onClick={() => setPasswordModal(true)}>
            <Lock size={16} /> Alterar Senha de Acesso
          </S.SecurityButton>
        </S.Card>
      </S.SettingsGrid>

      {/* ── Modal de Senha ── */}
      {passwordModal && (
        <S.ModalOverlay onClick={() => setPasswordModal(false)}>
          <S.ModalBox onClick={(e) => e.stopPropagation()}>
            <S.ModalHeader>
              <h3>Alterar Senha</h3>
              <button onClick={() => setPasswordModal(false)}>✕</button>
            </S.ModalHeader>

            <form onSubmit={handlePasswordSubmit}>
              <S.InputBlock>
                <label>Senha Atual</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={passwords.current}
                  onChange={(e) =>
                    setPasswords({ ...passwords, current: e.target.value })
                  }
                  required
                />
              </S.InputBlock>
              <S.InputBlock style={{ marginTop: "16px" }}>
                <label>Nova Senha</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={passwords.new}
                  onChange={(e) =>
                    setPasswords({ ...passwords, new: e.target.value })
                  }
                  required
                />
              </S.InputBlock>
              <S.InputBlock style={{ marginTop: "16px" }}>
                <label>Confirmar Nova Senha</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={passwords.confirm}
                  onChange={(e) =>
                    setPasswords({ ...passwords, confirm: e.target.value })
                  }
                  required
                />
              </S.InputBlock>
            </form>
          </S.ModalBox>
        </S.ModalOverlay>
      )}
    </S.Container>
  );
}
