import styled from "styled-components";

export const Container = styled.header`
  margin-bottom: 24px;

  h1 {
    font-size: 1.8rem;
    color: ${(props) => props.theme.colors.text};
    margin: 0 0 4px 0;
    letter-spacing: -0.03em;
  }
  p {
    color: ${(props) => props.theme.colors.textMuted};
    margin: 0;
    font-size: 0.95rem;
  }
`;
