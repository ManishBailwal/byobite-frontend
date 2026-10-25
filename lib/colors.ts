
export const COLORS = {
  // Brand
  primary: "#244638",       // Forest green
  primaryHover: "#1B382C",
  primaryLight: "#E8EFE9",
  secondary: "#D87852",     // Terracotta
  secondaryHover: "#C36542",
  accent: "#E9D9C3",        // Warm sand

  // Backgrounds
  background: "#FAF7F0",    // Warm cream
  surface: "#FFFFFF",
  surfaceSecondary: "#F0E9DD",
  surfaceHover: "#F5F0E7",

  // Text
  text: "#292824",          // Charcoal
  textSecondary: "#615D53",
  textMuted: "#817C72",
  textInverse: "#FFFFFF",

  // Borders
  border: "#E6DED1",
  borderLight: "#F0EAE1",
  borderStrong: "#CFC5B6",

  // Status
  success: "#2F6B4F",
  successLight: "#E7F2EA",
  warning: "#A96B20",
  warningLight: "#FFF2D9",
  error: "#B8443D",
  errorLight: "#FCEAE8",
  info: "#376B8C",
  infoLight: "#E8F2F8",

  // Interactive states
  focusRing: "#8AA997",
  overlay: "rgba(28, 35, 29, 0.45)",

  // Shadows
  shadow: "rgba(41, 40, 36, 0.08)",
  shadowStrong: "rgba(41, 40, 36, 0.14)",
} as const;

export type ColorKey = keyof typeof COLORS;
