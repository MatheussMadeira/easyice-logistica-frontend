import styled from "styled-components";

export const Container = styled.aside`
  width: 260px;
  height: 100vh;
  background: ${(props) => props.theme.colors.surface};
  border-right: 1px solid ${(props) => props.theme.colors.border};
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 100;
  transition: transform 0.3s ease-in-out;

  @media (max-width: 768px) {
    transform: translateX(-100%);

    &.open {
      transform: translateX(0);
    }
  }
`;
export const ThemeRow = styled.div`
  padding-top: 20px;
`;
export const Brand = styled.div`
  padding: 32px 24px;
  border-bottom: 1px solid ${(props) => props.theme.colors.border};

  h2 {
    color: ${(props) => props.theme.colors.primary};
    font-size: 1.5rem;
    font-weight: 800;
    letter-spacing: -0.05em;
  }

  span {
    color: ${(props) => props.theme.colors.textMuted};
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-weight: 600;
  }
`;

export const Nav = styled.nav`
  flex: 1;
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  overflow-y: auto;
  -webkit-overflow-scrolling: touch;
  &::-webkit-scrollbar {
    width: 0;
  }
  scrollbar-width: none;
`;
export const Badge = styled.span`
  margin-left: auto;
  background: ${({ theme }) => theme.colors.primary};
  color: white;
  font-size: 11px;
  font-weight: 700;
  min-width: 20px;
  height: 20px;
  border-radius: 999px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 6px;
  line-height: 1;
`;
export const MenuItem = styled.div`
  a {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border-radius: 8px;
    color: ${(props) => props.theme.colors.textMuted};
    text-decoration: none;
    font-size: 0.9rem;
    font-weight: 500;
    transition: all 0.2s;

    &:hover {
      background: ${(props) => props.theme.colors.background};
      color: ${(props) => props.theme.colors.text};
    }

    &.active {
      background: rgba(59, 130, 246, 0.1);
      color: ${(props) => props.theme.colors.primary};
      font-weight: 600;

      svg {
        color: ${(props) => props.theme.colors.primary};
      }
    }
  }
`;

export const Footer = styled.div`
  padding: 24px 16px;
  border-top: 1px solid ${(props) => props.theme.colors.border};

  button {
    width: 100%;
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    background: transparent;
    color: ${(props) => props.theme.colors.danger};
    border: none;
    border-radius: 8px;
    font-size: 0.9rem;
    font-weight: 600;
    transition: all 0.2s;

    &:hover {
      background: rgba(239, 68, 68, 0.1);
    }
  }
`;
