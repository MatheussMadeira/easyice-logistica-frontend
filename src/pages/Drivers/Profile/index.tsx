import { useState } from "react";
import { User, Lock, Save } from "lucide-react";
import { useAuth } from "../../../contexts/AuthContext";
import { useProfile } from "../../../hooks/useProfile";
import * as S from "./styles";

export function DriverProfile() {
  const { user } = useAuth();
  const { loading, updateProfile, changePassword } = useProfile();

  const [name, setName] = useState(user?.name ?? "");

  const [passwords, setPasswords] = useState({
    current: "",
    new: "",
    confirm: "",
  });

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfile(name);
  };

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await changePassword(
      passwords.current,
      passwords.new,
      passwords.confirm
    );
    if (success) setPasswords({ current: "", new: "", confirm: "" });
  };

  const initial = user?.name?.charAt(0).toUpperCase() ?? "?";

  return (
    <S.Container>
      <S.Card>
        {/* ── Avatar + nome + role ── */}
        <S.AvatarSection>
          <S.Avatar>{initial}</S.Avatar>
          <S.AvatarName>{user?.name}</S.AvatarName>
          <S.RoleBadge>Motorista</S.RoleBadge>
        </S.AvatarSection>

        <S.Divider />

        {/* ── Editar nome ── */}
        <form onSubmit={handleSaveProfile}>
          <S.SectionTitle>
            <User size={16} />
            <span>Informações Pessoais</span>
          </S.SectionTitle>

          <S.InputBlock>
            <label>Nome Completo</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Seu nome"
              required
            />
          </S.InputBlock>

          <S.InputBlock>
            <label>Telefone</label>
            <input type="tel" value={user?.phone ?? ""} disabled />
            <small>Para alterar o telefone, contate o administrador.</small>
          </S.InputBlock>

          <S.ActionRow>
            <S.Btn type="submit" disabled={loading}>
              <Save size={16} />
              {loading ? "Salvando..." : "Salvar Alterações"}
            </S.Btn>
          </S.ActionRow>
        </form>

        <S.Divider />

        {/* ── Alterar senha ── */}
        <form onSubmit={handleChangePassword}>
          <S.SectionTitle>
            <Lock size={16} />
            <span>Alterar Senha</span>
          </S.SectionTitle>

          <S.InputBlock>
            <label>Senha Atual</label>
            <input
              type="password"
              placeholder="••••••••"
              value={passwords.current}
              onChange={(e) =>
                setPasswords((p) => ({ ...p, current: e.target.value }))
              }
              required
            />
          </S.InputBlock>

          <S.InputBlock>
            <label>Nova Senha</label>
            <input
              type="password"
              placeholder="••••••••"
              value={passwords.new}
              onChange={(e) =>
                setPasswords((p) => ({ ...p, new: e.target.value }))
              }
              required
            />
          </S.InputBlock>

          <S.InputBlock>
            <label>Confirmar Nova Senha</label>
            <input
              type="password"
              placeholder="••••••••"
              value={passwords.confirm}
              onChange={(e) =>
                setPasswords((p) => ({ ...p, confirm: e.target.value }))
              }
              required
            />
          </S.InputBlock>

          <S.ActionRow>
            <S.Btn type="submit" $variant="danger" disabled={loading}>
              <Lock size={16} />
              {loading ? "Alterando..." : "Alterar Senha"}
            </S.Btn>
          </S.ActionRow>
        </form>
      </S.Card>
    </S.Container>
  );
}
