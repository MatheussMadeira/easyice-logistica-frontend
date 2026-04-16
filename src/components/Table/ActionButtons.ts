import styled from "styled-components";

export const ActionButton = styled.button`
  background: transparent;
  border: none;
  padding: 8px;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease-in-out;
  color: ${(props) => props.theme.colors.textMuted};

  &:hover {
    transform: scale(1.1);
  }

  &.edit {
    &:hover {
      color: #3b82f6;
      background: rgba(59, 130, 246, 0.1);
    }
  }

  &.delete {
    &:hover {
      color: #ef4444;
      background: rgba(239, 68, 68, 0.1);
    }
  }
  &.activate {
    color: ${({ theme }) => theme.colors.textMuted};
    &:hover {
      color: ${({ theme }) => theme.colors.success};
      background: rgba(34, 197, 94, 0.1);
    }
  }
`;
