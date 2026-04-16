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
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  padding: 24px;
  animation: ${overlayFadeIn} 0.2s ease-out;
`;

export const Container = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 16px;
  width: 100%;
  max-width: 680px;
  max-height: 85vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  animation: ${fadeIn} 0.25s ease-out;
`;

export const Header = styled.div`
  padding: 24px 28px 20px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  flex-shrink: 0;

  div {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  h2 {
    font-size: 17px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
    margin: 0;
  }

  span {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.textMuted};
  }

  button {
    background: transparent;
    border: none;
    color: ${({ theme }) => theme.colors.textMuted};
    cursor: pointer;
    padding: 4px;
    line-height: 1;
    font-size: 20px;
    &:hover {
      color: ${({ theme }) => theme.colors.text};
    }
  }
`;

export const Body = styled.div`
  overflow-y: auto;
  padding: 24px 28px;
  display: flex;
  flex-direction: column;
  gap: 24px;

  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.border};
    border-radius: 3px;
  }
`;

export const Section = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const SectionTitle = styled.h4`
  font-size: 11px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.08em;
  margin: 0;
`;

export const InfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

export const InfoItem = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;

  label {
    font-size: 11.5px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  span {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.text};
    font-weight: 500;
  }
`;

export const Divider = styled.hr`
  border: none;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  margin: 0;
`;

export const FinancialRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:last-child {
    border-bottom: none;
  }

  span {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.textMuted};
  }
  strong {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.text};
  }

  &.total {
    span {
      color: ${({ theme }) => theme.colors.text};
      font-weight: 600;
    }
    strong {
      color: ${({ theme }) => theme.colors.success};
      font-size: 16px;
    }
  }
`;

export const ExpenseCard = styled.div`
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  padding: 14px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const ExpenseCardHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  div {
    display: flex;
    align-items: center;
    gap: 8px;
    color: ${({ theme }) => theme.colors.textMuted};

    svg {
      flex-shrink: 0;
    }
    span {
      font-size: 13px;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.text};
    }
  }

  strong {
    font-size: 14px;
    font-weight: 700;
    color: ${({ theme }) => theme.colors.text};
  }
`;

export const ExpenseCardDetails = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

export const ExpenseTag = styled.span`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 6px;
  padding: 3px 10px;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const Footer = styled.div`
  padding: 16px 28px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  justify-content: flex-end;
  flex-shrink: 0;

  button {
    background: ${({ theme }) => theme.colors.text};
    color: ${({ theme }) => theme.colors.textDark};
    border: none;
    padding: 10px 24px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 500;
    font-family: ${({ theme }) => theme.font};
    cursor: pointer;
    transition: background 0.2s;
    &:hover {
      opacity: 0.8;
    }
  }
`;
export const ReceiptWrapper = styled.div`
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

export const ReceiptLabel = styled.span`
  font-size: 11px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.textMuted};
  text-transform: uppercase;
  letter-spacing: 0.06em;
`;

export const ReceiptImageLink = styled.a`
  position: relative;
  display: block;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.border};
  cursor: pointer;
  max-width: 100%;

  &:hover > div {
    opacity: 1;
  }
`;

export const ReceiptImage = styled.img`
  width: 100%;
  max-height: 200px;
  object-fit: cover;
  display: block;
  transition: filter 0.2s;

  ${ReceiptImageLink}:hover & {
    filter: brightness(0.6);
  }
`;

export const ReceiptOverlay = styled.div`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 600;
  color: white;
  opacity: 0;
  transition: opacity 0.2s;
  pointer-events: none;
`;
