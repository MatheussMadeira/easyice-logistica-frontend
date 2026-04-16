import styled from "styled-components";

export const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background: rgba(0, 0, 0, 0.75);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999;
  animation: fadeIn 0.2s ease-out;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

export const Container = styled.div`
  background: ${(props) => props.theme.colors.surface};
  width: 100%;
  max-width: 400px;
  border-radius: 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  animation: slideUp 0.3s ease-out;

  @keyframes slideUp {
    from {
      opacity: 0;
      transform: translateY(20px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const IconWrapper = styled.div<{ $variant?: "danger" | "warning" }>`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: ${({ $variant }) =>
    $variant === "warning"
      ? "rgba(245, 158, 11, 0.1)"
      : "rgba(239, 68, 68, 0.1)"};
  color: ${({ $variant }) => ($variant === "warning" ? "#f59e0b" : "#ef4444")};
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 16px;
`;

export const Content = styled.div`
  h3 {
    color: ${(props) => props.theme.colors.text};
    font-size: 1.2rem;
    margin: 0 0 8px 0;
  }
  p {
    color: ${(props) => props.theme.colors.textMuted};
    font-size: 0.95rem;
    margin: 0;
    line-height: 1.5;
  }
`;

export const Actions = styled.div`
  display: flex;
  gap: 12px;
  width: 100%;
  margin-top: 24px;

  button {
    flex: 1;
    padding: 10px;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;

    &.btn-cancel {
      background: transparent;
      border: 1px solid ${(props) => props.theme.colors.border};
      color: ${(props) => props.theme.colors.text};
      &:hover {
        background: rgba(255, 255, 255, 0.05);
      }
    }

    .btn-confirm {
      &.danger {
        background: ${({ theme }) => theme.colors.danger};
        &:hover {
          background: #dc2626;
        }
      }
      &.warning {
        background: ${({ theme }) => theme.colors.warning};
        color: #09090b;
        &:hover {
          background: #d97706;
        }
      }
    }
  }
`;
