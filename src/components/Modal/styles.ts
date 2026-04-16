import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
from { opacity: 0; transform: translateY(12px); }
to   { opacity: 1; transform: translateY(0); }
`;

const overlayFadeIn = keyframes`
from { opacity: 0; }
to   { opacity: 1; }
`;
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
  animation: ${overlayFadeIn} 0.2s ease-out;
`;

export const Container = styled.div`
  background: ${(props) => props.theme.colors.surface};
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  border-radius: 12px;
  border: 1px solid ${(props) => props.theme.colors.border};
  box-shadow: 0 5px 10px -12px rgba(0, 0, 0, 0.5);
  display: flex;
  flex-direction: column;
  animation: ${fadeIn} 0.35s ease-out;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};

  h2 {
    font-size: 1.25rem;
    color: ${(props) => props.theme.colors.text};
    margin: 0;
    font-weight: 600;
  }

  button {
    background: transparent;
    border: none;
    color: ${(props) => props.theme.colors.textMuted};
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.2s;

    &:hover {
      color: ${(props) => props.theme.colors.danger};
    }
  }
`;

export const Form = styled.form`
  display: flex;
  flex-direction: column;
`;

export const Footer = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid ${(props) => props.theme.colors.border};
  background: rgba(0, 0, 0, 0.2);
  border-radius: 0 0 12px 12px;

  button {
    padding: 10px 20px;
    border-radius: 8px;
    font-weight: 600;
    font-size: 0.9rem;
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

    .btn-submit {
      background: ${(props) => props.theme.colors.primary};
      color: #ffffff;
      &:hover {
        opacity: 0.8;
      }
    }
  }
`;

export const Content = styled.div`
  padding: 24px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  .antd-datepicker {
    background-color: ${(props) => props.theme.colors.background} !important;
    border: 1px solid ${(props) => props.theme.colors.border} !important;
    box-shadow: none !important;

    &:hover {
      border-color: ${(props) => props.theme.colors.primary} !important;
    }

    input {
      color: ${(props) => props.theme.colors.text} !important;
      font-size: 0.95rem !important;

      &::placeholder {
        color: #52525b !important;
      }
    }

    .ant-picker-suffix {
      color: ${(props) => props.theme.colors.textMuted} !important;
    }
  }
`;
export const FileInputLabel = styled.label<{ $hasFile: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: ${({ theme }) => theme.colors.background};
  border: 1px dashed
    ${({ $hasFile, theme }) =>
      $hasFile ? theme.colors.success : theme.colors.border};
  border-radius: 8px;
  cursor: pointer;
  transition: border-color 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  svg {
    color: ${({ $hasFile, theme }) =>
      $hasFile ? theme.colors.success : theme.colors.textMuted};
    flex-shrink: 0;
  }

  span {
    font-size: 13px;
    color: ${({ $hasFile, theme }) =>
      $hasFile ? theme.colors.text : theme.colors.textMuted};
  }

  input {
    display: none;
  }
`;
export const InputGroup = styled.div<{ $halfWidth?: boolean }>`
  display: flex;
  flex-direction: column;
  gap: 8px;
  grid-column: ${(props) => (props.$halfWidth ? "span 1" : "span 2")};

  label {
    font-size: 0.85rem;
    font-weight: 600;
    color: ${(props) => props.theme.colors.textMuted};
  }

  input,
  select {
    width: 100%;
    padding: 12px 16px;
    background-color: ${(props) => props.theme.colors.background};
    border: 1px solid ${(props) => props.theme.colors.border};
    border-radius: 8px;
    font-size: 0.95rem;
    color: ${(props) => props.theme.colors.text};
    outline: none;
    transition: all 0.2s;

    &:focus {
      outline: none;
      border-color: ${({ theme }) => theme.colors.primary};
    }

    option {
      background: ${({ theme }) => theme.colors.surface};
    }

    &:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    &::placeholder {
      color: #52525b;
    }
  }
`;
