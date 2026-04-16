import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
from { opacity: 0; transform: translateY(12px); }
to   { opacity: 1; transform: translateY(0); }
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
  animation: ${fadeIn} 0.35s ease-out;
`;

export const AlertBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(245, 158, 11, 0.08);
  border: 1px solid rgba(245, 158, 11, 0.2);
  padding: 16px 24px;
  border-radius: 12px;

  .icon {
    color: #f59e0b;
    display: flex;
  }

  .content {
    flex: 1;
    font-size: 0.9rem;

    strong {
      color: #f59e0b;
    }
    span {
      color: ${({ theme }) => theme.colors.textMuted};
    }
  }

  button {
    background: #f59e0b;
    color: #09090b;
    border: none;
    padding: 8px 16px;
    border-radius: 6px;
    font-size: 0.85rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: background 0.2s;

    &:hover {
      background: #d97706;
    }
  }

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
    button {
      width: 100%;
      text-align: center;
    }
  }
`;

export const GridKPIs = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
`;

export const GridCharts = styled.div`
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 16px;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
`;

export const ChartCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: 24px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  height: 380px;
  transition: border-color 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderHover};
  }
`;

export const ChartHeader = styled.div`
  margin-bottom: 20px;

  h3 {
    color: ${({ theme }) => theme.colors.text};
    font-size: 1rem;
    font-weight: 600;
    margin: 0 0 4px 0;
  }

  span {
    color: ${({ theme }) => theme.colors.textMuted};
    font-size: 0.82rem;
  }
`;

export const ChartArea = styled.div`
  flex: 1;
  width: 100%;
`;
export const DashboardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
`;

export const OSSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const OSSectionTitle = styled.p`
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
  margin: 0;
`;

export const OSList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const OSCard = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  padding: 14px 20px;
  cursor: pointer;
  transition: border-color 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
  }

  .os-left {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-shrink: 0;
    .os-number {
      font-weight: 700;
      color: ${({ theme }) => theme.colors.textMuted};
      font-size: 14px;
    }
  }

  .os-center {
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;
    strong {
      font-size: 14px;
      color: ${({ theme }) => theme.colors.text};
    }
    span {
      font-size: 12px;
      color: ${({ theme }) => theme.colors.textMuted};
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 300px;
    }
  }

  .os-right {
    flex-shrink: 0;
  }
`;
