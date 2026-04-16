import styled from "styled-components";

export const Container = styled.div`
  background: ${(props) => props.theme.colors.surface};
  border: 1px solid ${(props) => props.theme.colors.border};
  padding: 24px;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;

  .header {
    display: flex;
    justify-content: space-between;
    align-items: center;

    span {
      color: ${(props) => props.theme.colors.textMuted};
      font-size: 0.9rem;
      font-weight: 500;
    }

    .icon-wrapper {
      padding: 8px;
      border-radius: 8px;
      display: flex;

      &.blue {
        background: rgba(59, 130, 246, 0.1);
        color: #3b82f6;
      }
      &.green {
        background: rgba(16, 185, 129, 0.1);
        color: #10b981;
      }
      &.orange {
        background: rgba(245, 158, 11, 0.1);
        color: #f59e0b;
      }
      &.purple {
        background: rgba(139, 92, 246, 0.1);
        color: #8b5cf6;
      }
    }
  }

  h3 {
    color: ${(props) => props.theme.colors.text};
    font-size: 1.8rem;
    font-weight: 700;
    margin: 0;
  }

  .trend {
    margin: 0;
    font-size: 0.8rem;
    font-weight: 500;

    &.positive {
      color: #10b981;
    }
    &.negative {
      color: #ef4444;
    }
    &.neutral {
      color: ${(props) => props.theme.colors.textMuted};
    }
  }
`;
