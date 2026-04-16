import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
from { opacity: 0; transform: translateY(12px); }
to   { opacity: 1; transform: translateY(0); }
`;

const overlayFadeIn = keyframes`
from { opacity: 0; }
to   { opacity: 1; }
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  animation: ${fadeIn} 0.35s ease-out;
`;

export const SettingsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  > *:first-child {
    grid-column: 1 / -1;
  }
  @media (max-width: 600px) {
    display: flex;
    flex-direction: column;
  }
`;

export const Card = styled.section`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 16px;
  padding: 28px;
  transition: border-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
  }
`;

export const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 6px;
`;

export const IconBadge = styled.div<{ $color: string }>`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  background: ${({ $color }) => `${$color}1a`};
  border: 1px solid ${({ $color }) => `${$color}2e`};
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;

export const CardTitle = styled.h3`
  font-size: 15px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;

export const CardSubtitle = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.5;
  margin: 0 0 24px 0;
  padding-left: 50px;
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

export const InputBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 11.5px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textMuted};
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  input {
    background: ${({ theme }) => theme.colors.background};
    border: 1px solid ${({ theme }) => theme.colors.border};
    border-radius: 8px;
    padding: 10px 14px;
    color: ${({ theme }) => theme.colors.text};
    font-size: 14px;
    font-family: ${({ theme }) => theme.font};
    transition: border-color 0.2s, box-shadow 0.2s;
    outline: none;

    &:focus {
      border-color: ${({ theme }) => theme.colors.primary};
      box-shadow: 0 0 0 3px ${({ theme }) => theme.colors.primary}22;
    }

    &::placeholder {
      color: ${({ theme }) => theme.colors.textMuted};
      opacity: 0.4;
    }
  }
`;

export const ActionArea = styled.div`
  margin-top: 20px;
  display: flex;
  justify-content: flex-end;

  .btn-primary {
    display: flex;
    align-items: center;
    gap: 8px;
    background: ${({ theme }) => theme.colors.primary};
    color: white;
    border: none;
    border-radius: 8px;
    padding: 10px 20px;
    font-size: 13.5px;
    font-weight: 500;
    font-family: ${({ theme }) => theme.font};
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: ${({ theme }) => theme.colors.primaryHover};
    }
  }
`;

export const ToggleList = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ToggleRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  cursor: pointer;
  user-select: none;

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  &:first-child {
    padding-top: 0;
  }
`;

export const ToggleInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;

  span {
    font-size: 14px;
    font-weight: 500;
    color: ${({ theme }) => theme.colors.text};
  }

  small {
    font-size: 12px;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

export const ToggleSwitch = styled.div<{ $checked: boolean }>`
  width: 42px;
  height: 24px;
  border-radius: 12px;
  background: ${({ $checked, theme }) =>
    $checked ? theme.colors.primary : theme.colors.border};
  position: relative;
  flex-shrink: 0;
  transition: background 0.25s ease;

  &::after {
    content: "";
    position: absolute;
    top: 3px;
    left: ${({ $checked }) => ($checked ? "21px" : "3px")};
    width: 18px;
    height: 18px;
    border-radius: 50%;
    background: white;
    transition: left 0.25s ease;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.35);
  }
`;

export const SecurityButton = styled.button`
  width: 100%;
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 8px;
  padding: 12px 16px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 14px;
  font-weight: 500;
  font-family: ${({ theme }) => theme.font};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.danger};
    color: ${({ theme }) => theme.colors.danger};
    background: ${({ theme }) => theme.colors.danger}0d;
  }
`;

//------

export const ModalOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: ${overlayFadeIn} 0.2s ease-out;
`;

export const ModalBox = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 16px;
  padding: 28px;
  width: 100%;
  max-width: 420px;
  animation: ${fadeIn} 0.25s ease-out;
`;

export const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;

  h3 {
    font-size: 16px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
    margin: 0;
  }

  button {
    background: transparent;
    border: none;
    color: ${({ theme }) => theme.colors.textMuted};
    cursor: pointer;
    font-size: 18px;
    line-height: 1;

    &:hover {
      color: ${({ theme }) => theme.colors.text};
    }
  }
`;

export const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  margin-top: 24px;

  button {
    padding: 10px 20px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    font-family: ${({ theme }) => theme.font};
    cursor: pointer;
    transition: all 0.2s;

    &[type="button"] {
      background: transparent;
      border: 1px solid ${({ theme }) => theme.colors.border};
      color: ${({ theme }) => theme.colors.textMuted};
      &:hover {
        border-color: ${({ theme }) => theme.colors.borderHover};
      }
    }

    &[type="submit"] {
      background: ${({ theme }) => theme.colors.text};
      border: none;
      color: ${({ theme }) => theme.colors.textDark};
      &:hover {
        opacity: 0.8;
      }
      &:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
    }
  }
`;
