import type { ThemeConfig } from "antd";

export const colors = {
  primary: "#555b60",
  secondary: "#1677ff",
  secondaryHover: "#4096ff",
  secondaryActive: "#0958d9",
  success: "#52c41a",
  warning: "#faad14",
  error: "#ff4d4f",
  info: "#1677ff",
  background: "#f7f7f8",
  surface: "#ffffff",
  border: "#d9dcdf",
} as const;

export const antdTheme: ThemeConfig = {
  token: {
    borderRadius: 8,
    colorBgContainer: colors.surface,
    colorBgLayout: colors.background,
    colorBorder: colors.border,
    colorBorderSecondary: colors.border,
    colorError: colors.error,
    colorFillAlter: colors.background,
    colorInfo: colors.info,
    colorLink: colors.secondary,
    colorLinkActive: colors.secondaryActive,
    colorLinkHover: colors.secondaryHover,
    colorPrimary: colors.primary,
    colorSuccess: colors.success,
    colorText: colors.primary,
    colorTextDescription: colors.primary,
    colorTextHeading: colors.primary,
    colorTextSecondary: colors.primary,
    colorWarning: colors.warning,
  },
};
