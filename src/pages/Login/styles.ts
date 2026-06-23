import styled from "styled-components";

export const LoginWrapper = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: ${(props) => props.theme.colors.background};
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 99999;
`;

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  backdrop-filter: blur(12px);
  z-index: 20000;
`;
export const SystemBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.3);
  color: #3b82f6;
  font-size: 12px;
  font-weight: 600;
  padding: 6px 15px;
  border-radius: 999px;
  margin-bottom: 25px;
  letter-spacing: 0.03em;
`;
export const LoginContainer = styled.div`
  background: ${(props) => props.theme.colors.background};
  width: 90%;
  max-width: 500px;
  padding: 40px;
  border-radius: 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  gap: 24px;
  z-index: 30000;
`;

export const LoginHeader = styled.div`
  text-align: center;
  h2 {
    color: ${(props) => props.theme.colors.text};
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: -0.025em;
  }
  p {
    color: ${(props) => props.theme.colors.textMuted};
    font-size: 0.9rem;
    margin-top: 8px;
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;

  label {
    font-size: 11px;
    font-weight: 600;
    color: ${(props) => props.theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
`;

export const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;

  input {
    width: 100%;
    padding: 12px 16px;
    background-color: ${(props) =>
      props.theme.colors.background}; // 👈 era #000
    border: 1px solid ${(props) => props.theme.colors.border};
    border-radius: 8px;
    font-size: 14px;
    color: ${(props) => props.theme.colors.text};
    outline: none;
    transition: all 0.2s;
    box-sizing: border-box;

    &:focus {
      border-color: ${(props) => props.theme.colors.primary};
      box-shadow: 0 0 0 1px ${(props) => props.theme.colors.primary};
    }

    &::placeholder {
      color: ${(props) => props.theme.colors.textMuted}; // 👈 era #3f3f46
    }
  }
`;

export const BotaoEntrar = styled.button`
  background: ${(props) =>
    props.theme.colors.primary}; // 👈 era theme.colors.text
  color: #ffffff; // 👈 sempre branco
  border: none;
  padding: 14px;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    opacity: 0.85;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;
export const IconButton = styled.button`
  position: absolute;
  right: 12px;
  background: none;
  border: none;
  color: ${(props) => props.theme.colors.textMuted};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.2s;

  &:hover {
    color: ${(props) => props.theme.colors.primary};
  }
`;
export const ErrorMsg = styled.span`
  color: ${(props) => props.theme.colors.danger};
  font-size: 12px;
  text-align: center;
  background: rgba(239, 68, 68, 0.1);
  padding: 8px;
  border-radius: 6px;
`;
