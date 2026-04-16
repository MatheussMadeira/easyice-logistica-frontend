import type { DefaultTheme } from "styled-components";

export const darkTheme: DefaultTheme = {
  colors: {
    background: "#09090b",
    surface: "#121214",
    border: "#1f1f23",
    borderHover: "#27272a",
    primary: "#3b82f6",
    primaryHover: "#2563eb",
    text: "#fafafa",
    textMuted: "#a1a1aa",
    textDark: "#09090b",
    success: "#22c55e",
    danger: "#ef4444",
    warning: "#f59e0b",
  },
  font: "'Inter', sans-serif",
};

export const lightTheme: DefaultTheme = {
  colors: {
    background: "#f4f4f5",
    surface: "#ffffff",
    border: "#e4e4e7",
    borderHover: "#d4d4d8",
    primary: "#3b82f6",
    primaryHover: "#2563eb",
    text: "#09090b",
    textMuted: "#71717a",
    textDark: "#09090b",
    success: "#16a34a",
    danger: "#dc2626",
    warning: "#d97706",
  },
  font: "'Inter', sans-serif",
};

export const theme = darkTheme;
export type MyTheme = DefaultTheme;
