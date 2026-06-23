import { createGlobalStyle } from "styled-components";
import { theme } from "./theme";

export const GlobalStyle = createGlobalStyle`
  @import url("https://fonts.googleapis.com/css2?family=Inter:wght@100;300;400;500;600;700;800;900&display=swap");

  input[type="number"]::-webkit-outer-spin-button,
  input[type="number"]::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  input[type="number"] {
    -moz-appearance: textfield;
    appearance: textfield;
  }
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: ${(props) => props.theme.font};
    user-select: none; 
    -webkit-tap-highlight-color: transparent;
  }
  .swal2-container {
    z-index: 99999 !important;
  } 
  html, body, #root {
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    background-color: ${theme.colors.background}; 
  }

  button, [role="button"] {
    cursor: pointer;
  }

  input, textarea {
    user-select: text;
    cursor: text;
  }
  #root {
    display: flex;
    flex-direction: column;
  }
  body {
    background-color: ${(props) => props.theme.colors.background};
    color: ${(props) => props.theme.colors.text};
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
   }

  ::-webkit-scrollbar {
    width: 6px;
  }
  ::-webkit-scrollbar-thumb {
    background: ${(props) => props.theme.colors.border};
    border-radius: 10px;
  }
  ::-webkit-scrollbar-track {
    background: transparent;
  }
  @media (max-width: 768px) {
  input, select, textarea {
    font-size: 16px !important; 
  }
}
  
`;
