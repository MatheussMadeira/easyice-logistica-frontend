import styled, { keyframes } from "styled-components";
export const TableWrapper = styled.div`
  overflow-x: auto;
  width: 100%;
  -webkit-overflow-scrolling: touch;
`;
const shimmer = keyframes`
0%   { background-position: -600px 0; }
100% { background-position: 600px 0; }
`;

export const Skeleton = styled.div`
  height: 16px;
  border-radius: 6px;
  background: linear-gradient(
    90deg,
    ${({ theme }) => theme.colors.border} 25%,
    ${({ theme }) => theme.colors.borderHover} 50%,
    ${({ theme }) => theme.colors.border} 75%
  );
  background-size: 600px 100%;
  animation: ${shimmer} 1.4s ease infinite;
`;
export const StyledTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  text-align: left;

  th {
    padding: 16px 24px;
    font-size: 0.85rem;
    font-weight: 600;
    color: ${(props) => props.theme.colors.textMuted};
    text-transform: uppercase;
    letter-spacing: 0.05em;
    background: rgba(255, 255, 255, 0.02);
    border-bottom: 1px solid ${(props) => props.theme.colors.border};
    white-space: nowrap;
  }

  td {
    padding: 16px 24px;
    font-size: 0.95rem;
    color: ${(props) => props.theme.colors.text};
    border-bottom: 1px solid ${(props) => props.theme.colors.border};
    vertical-align: middle;
  }

  tbody tr {
    transition: background 0.2s;
    &:hover {
      background: rgba(255, 255, 255, 0.02);
    }
  }
  .actions {
    text-align: right;
    display: flex;
    gap: 8px;
  }
`;
