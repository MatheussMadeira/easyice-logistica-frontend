import styled, { keyframes } from "styled-components";
export {
  OSSection,
  OSSectionTitle,
  OSList,
  OSCard,
} from "../../Admin/Dashboard/styles";
const fadeIn = keyframes`
from { opacity: 0; transform: translateY(12px); }
to   { opacity: 1; transform: translateY(0); }
`;

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 720px;
  margin: 0 auto;
  animation: ${fadeIn} 0.35s ease-out;
`;

/* ── Empty State ── */
export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  padding: 64px 24px;
  background: ${({ theme }) => theme.colors.surface};
  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: 16px;
  text-align: center;

  svg {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  h3 {
    font-size: 18px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
    margin: 0;
  }

  p {
    font-size: 14px;
    color: ${({ theme }) => theme.colors.textMuted};
    margin: 0;
  }
`;

/* ── Diary Card ── */
export const DiaryCard = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 16px;
  overflow: hidden;
`;

export const DiaryHeader = styled.div`
  padding: 20px 24px;
  background: ${({ theme }) => theme.colors.primary}15;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: flex-start;
  }
`;

export const DiaryInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  h3 {
    font-size: 16px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
    margin: 0;
    display: flex;
    align-items: center;
    gap: 8px;
  }

  span {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.textMuted};
    display: flex;
    align-items: center;
    gap: 4px;
  }
`;

export const ActiveDot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.success};
  display: inline-block;
  flex-shrink: 0;
`;

export const DiaryStats = styled.div`
  display: flex;
  gap: 24px;
  flex-shrink: 0;

  div {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;

    label {
      font-size: 11px;
      font-weight: 600;
      color: ${({ theme }) => theme.colors.textMuted};
      text-transform: uppercase;
      letter-spacing: 0.05em;
    }

    span {
      font-size: 16px;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.text};
    }
  }
`;

/* ── Expenses ── */
export const ExpensesSection = styled.div`
  padding: 20px 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

export const ExpensesSectionHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  h4 {
    font-size: 14px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.text};
    margin: 0;
  }
`;

export const ExpenseItem = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 12px 16px;
  background: ${({ theme }) => theme.colors.background};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 10px;
  gap: 12px;

  .left {
    display: flex;
    align-items: center;
    gap: 12px;
    flex: 1;
    min-width: 0;
  }

  .icon {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .info {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;

    span {
      font-size: 14px;
      font-weight: 500;
      color: ${({ theme }) => theme.colors.text};
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    small {
      font-size: 12px;
      color: ${({ theme }) => theme.colors.textMuted};
    }
  }

  .right {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-shrink: 0;

    strong {
      font-size: 14px;
      font-weight: 700;
      color: ${({ theme }) => theme.colors.text};
    }
  }
`;

export const RemoveBtn = styled.button`
  background: transparent;
  border: none;
  color: ${({ theme }) => theme.colors.textMuted};
  cursor: pointer;
  display: flex;
  padding: 4px;
  border-radius: 6px;
  transition: all 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.danger};
    background: ${({ theme }) => theme.colors.danger}15;
  }
`;
export const FileInputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;

  label.field-label {
    font-size: 11.5px;
    font-weight: 600;
    color: ${({ theme }) => theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.06em;
  }
`;

/* ── Actions ── */
export const DiaryActions = styled.div`
  padding: 16px 24px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  gap: 12px;
  justify-content: flex-end;

  @media (max-width: 480px) {
    flex-direction: column;
  }
`;

export const BtnDanger = styled.button`
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.border};
  color: ${({ theme }) => theme.colors.textMuted};
  padding: 10px 20px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  font-family: ${({ theme }) => theme.font};
  cursor: pointer;
  transition: all 0.2s;

  &:hover {
    border-color: ${({ theme }) => theme.colors.danger};
    color: ${({ theme }) => theme.colors.danger};
  }
`;

export const BtnSuccess = styled.button`
  background: ${({ theme }) => theme.colors.success};
  border: none;
  color: white;
  padding: 10px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 600;
  font-family: ${({ theme }) => theme.font};
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: background 0.2s;

  &:hover {
    background: #16a34a;
  }
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

/* ── Expense Type Selector ── */
export const ExpenseTypeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 10px;
`;

export const ExpenseTypeBtn = styled.button<{
  $active: boolean;
  $color: string;
}>`
  background: ${({ $active, $color }) =>
    $active ? `${$color}20` : "transparent"};
  border: 1px solid
    ${({ $active, $color, theme }) => ($active ? $color : theme.colors.border)};
  border-radius: 10px;
  padding: 14px 8px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.2s;
  font-family: ${({ theme }) => theme.font};

  svg {
    color: ${({ $active, $color, theme }) =>
      $active ? $color : theme.colors.textMuted};
  }

  span {
    font-size: 12px;
    font-weight: 500;
    color: ${({ $active, $color, theme }) =>
      $active ? $color : theme.colors.textMuted};
  }

  &:hover {
    border-color: ${({ $color }) => $color};
    background: ${({ $color }) => `${$color}10`};
  }
`;
