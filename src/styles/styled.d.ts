import "styled-components";

declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      background: string;
      surface: string;
      border: string;
      borderHover: string;
      primary: string;
      primaryHover: string;
      text: string;
      textMuted: string;
      textDark: string;
      success: string;
      danger: string;
      warning: string;
    };
    font: string;
  }
}
