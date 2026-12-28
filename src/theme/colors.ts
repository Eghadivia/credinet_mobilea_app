import type { Theme, ThemeColors } from "./types";

// App-redesign palette: `.cursor/ui-reference/app-redesign/`
// Update hex values here only — screens use `useTheme().colors.*`

const baseColors: ThemeColors = {
  // Text
  white: "#FFFFFF",
  offWhite: "#FFFFFFE5",
  black: "#FFFFFF",
  transparent: "transparent",
  textPrimary: "#FFFFFF",
  textSecondary: "#FFFFFFCC",
  avatarRingBorder: "rgba(255, 255, 255, 0.45)",
  muted: "#FFFFFFCC",

  // Brand
  primary: "#FC484C",
  accent: "#FC484C",
  label: "#FF5E57",
  link: "#FF5E57",
  danger: "#FB4B4D",
  settingsEdit: "#FB4B4D",

  // Accents
  secondary: "#A194FC",
  secure: "#A194FC",
  info: "#A194FC",

  // Status
  success: "#68CB68",
  warning: "#F9A713",
  pending: "#F9A713",

  // Backgrounds
  background: "#030037",
  backgroundAlt: "#030037",
  statusBarBackground: "#0A0624",
  splashBase: "#07030F",
  card: "#101040",
  surface: "#101040",
  quickServicesTray: "#110F40",
  quickServicesTrayBorder: "#F8F7FF4D",
  quickServicesTrayBackground: "#04011F9C",
  quickServiceAirtime: "#F44F4D",
  quickServiceData: "#372CA8",
  quickServiceElectricity: "#F9753A",
  quickServiceCable: "#F24F52",
  shadow: "#000000",

  // Inputs
  inputBackground: "#FFFFFF",
  inputText: "#030037",
  inputBorder: "#E0E0E0",
  meterValidationCardText: "#000000",
  meterValidationCardDivider: "#CBCBCB",
  placeholder: "#0000004F",
  passwordIcon: "#6C7278",
  settingsPlaceholder: "#0000004F",
  borderLight: "#FFFFFF40",

  // Borders
  border: "#1E1E4A",
  cardBorder: "#1E1E4A",
  divider: "#1E1E4A",
  transactionDivider: "#4A4878",

  // Overlays
  modalBackdrop: "rgba(0, 0, 0, 0.55)",
  overlay: "rgba(0, 0, 0, 0.55)",

  // Auth (legacy — prefer textPrimary / label / placeholder)
  loginSubtitle: "#FFFFFFCC",
  loginForgotPassword: "#FF5E57",
  loginRememberMe: "#FFFFFFCC",
  loginCreateAccount: "#FF5E57",
  loginTerms: "#FFFFFFCC",

  // Tab bar
  tabBarActive: "#FC484C",
  tabBarInactive: "#6C7278",
  tabBarBackground: "#FFFFFF",
  tabBarBackgroundScrolling: "#FFFFFF99",
  tabBarBorder: "#FFFFFF",
  iconButtonBackground: "#1A1A4A",
  selectedBorder: "#FB4B4D",
  selectedBackground: "#1A0A2E",

  // Home
  providerIconBackground: "#FFFFFF",
  transactionInfoCardBorder: "#ECE7F3",
  transactionInfoIconBg: "#FFDEDF",
  transactionListIconBackground: "#FFDCDD",
  rechargeChipText: "#4C4C4C",
  rechargeChipBorderSelected: "#FF8E90",
  dashboard: "#E00043",

  // Electricity token & copy action
  electricityTokenBackground: "#F5F3FF",
  electricityTokenBorder: "#DDD6FE",
  electricityTokenLabel: "#7C3AED",
  electricityTokenValue: "#111827",
  copyButtonBackground: "#FFFFFF",
  copyButtonBorder: "#E5E7EB",
  copyButtonText: "#374151",
  copyButtonSuccessText: "#16A34A",
};

export const lightColors: ThemeColors = { ...baseColors };
export const darkColors: ThemeColors = { ...baseColors };

export const lightTheme: Theme = { name: "light", colors: lightColors };
export const darkTheme: Theme = { name: "dark", colors: darkColors };
