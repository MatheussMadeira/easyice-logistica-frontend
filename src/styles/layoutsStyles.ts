import styled from "styled-components";

export const Wrapper = styled.div`
  display: flex;
  min-height: 100vh;
  background: ${(props) => props.theme.colors.background};
`;

export const MainContent = styled.main`
  flex: 1;
  margin-left: 260px;
  width: calc(100% - 260px);
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    margin-left: 0;
    width: 100%;
  }
`;
export const AlertBanner = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  background: rgba(245, 158, 11, 0.08);
  border: 1px solid rgba(245, 158, 11, 0.2);
  border-radius: 12px;
  padding: 14px 20px;
  margin-bottom: 8px;

  .icon {
    color: #f59e0b;
    flex-shrink: 0;
  }

  .content {
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;
    strong {
      color: #f59e0b;
      font-size: 14px;
    }
    span {
      color: ${({ theme }) => theme.colors.textMuted};
      font-size: 13px;
    }
  }
`;
export const MobileHeader = styled.header`
  display: none;
  align-items: center;
  gap: 16px;
  padding: 16px 24px;
  background: ${(props) => props.theme.colors.surface};
  border-bottom: 1px solid ${(props) => props.theme.colors.border};

  button {
    background: none;
    border: none;
    color: ${(props) => props.theme.colors.text};
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
  }

  h2 {
    font-size: 1.25rem;
    color: ${(props) => props.theme.colors.primary};
    margin: 0;
    font-weight: 700;
  }

  @media (max-width: 768px) {
    display: flex;
  }
`;

export const ContentWrapper = styled.div`
  padding: 32px;
  flex: 1;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 16px;
  }
`;

export const Overlay = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: block;
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: rgba(0, 0, 0, 0.6);
    z-index: 90;
    backdrop-filter: blur(2px);
  }
`;
