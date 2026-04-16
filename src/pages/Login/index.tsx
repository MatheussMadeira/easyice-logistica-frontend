import { useState, useContext } from "react";
import { AuthContext } from "../../contexts/AuthContext";
import { Eye, EyeOff, Truck } from "lucide-react"; // 👈 Truck para logística
import * as S from "./styles";
import { useNavigate } from "react-router-dom";

export function Login() {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [carregando, setCarregando] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { signIn } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCarregando(true);
    try {
      await signIn({ phone, password });
      navigate("/");
    } catch {
    } finally {
      setCarregando(false);
    }
  };

  return (
    <S.LoginWrapper>
      <S.Overlay />
      <S.LoginContainer>
        <S.LoginHeader>
          <S.SystemBadge>
            <Truck size={14} />
            Gestão de Logística
          </S.SystemBadge>

          <h2>EasyIce System</h2>
          <p>Entre com suas credenciais para acessar</p>
        </S.LoginHeader>

        <S.Form onSubmit={handleSubmit}>
          <S.InputGroup>
            <label>Telefone</label>
            <S.InputWrapper>
              <input
                type="tel"
                placeholder="(31) 99999-9999"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                required
                autoFocus
              />
            </S.InputWrapper>
          </S.InputGroup>

          <S.InputGroup>
            <label>Senha</label>
            <S.InputWrapper>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <S.IconButton
                type="button"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </S.IconButton>
            </S.InputWrapper>
          </S.InputGroup>

          <S.BotaoEntrar type="submit" disabled={carregando}>
            {carregando ? "Autenticando..." : "Entrar no Sistema"}
          </S.BotaoEntrar>
        </S.Form>
      </S.LoginContainer>
    </S.LoginWrapper>
  );
}
