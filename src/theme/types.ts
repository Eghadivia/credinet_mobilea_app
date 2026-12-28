/** Theme color tokens. Values live in `colors.ts`. */
export type ThemeColors = {
  white: string;
  offWhite: string;
  black: string;
  transparent: string;
  textPrimary: string;
  textSecondary: string;
  avatarRingBorder: string;
  muted: string;

  primary: string;
  accent: string;
  label: string;
  link: string;
  danger: string;
  settingsEdit: string;

  secondary: string;
  secure: string;
  info: string;

  success: string;
  warning: string;
  pending: string;

  background: string;
  backgroundAlt: string;
  statusBarBackground: string;
  splashBase: string;
  card: string;
  surface: string;
  quickServicesTray: string;
  quickServicesTrayBorder: string;
  quickServicesTrayBackground: string;
  quickServiceAirtime: string;
  quickServiceData: string;
  quickServiceElectricity: string;
  quickServiceCable: string;
  shadow: string;

  inputBackground: string;
  inputText: string;
  inputBorder: string;
  meterValidationCardText: string;
  meterValidationCardDivider: string;
  placeholder: string;
  passwordIcon: string;
  settingsPlaceholder: string;
  borderLight: string;
  border: string;
  cardBorder: string;
  divider: string;
  transactionDivider: string;

  modalBackdrop: string;
  overlay: string;

  loginSubtitle: string;
  loginForgotPassword: string;
  loginRememberMe: string;
  loginCreateAccount: string;
  loginTerms: string;

  tabBarActive: string;
  tabBarInactive: string;
  tabBarBackground: string;
  tabBarBackgroundScrolling: string;
  tabBarBorder: string;
  iconButtonBackground: string;
  selectedBorder: string;
  selectedBackground: string;

  providerIconBackground: string;
  transactionInfoCardBorder: string;
  transactionInfoIconBg: string;
  transactionListIconBackground: string;
  rechargeChipText: string;
  rechargeChipBorderSelected: string;
  dashboard: string;

  electricityTokenBackground: string;
  electricityTokenBorder: string;
  electricityTokenLabel: string;
  electricityTokenValue: string;
  copyButtonBackground: string;
  copyButtonBorder: string;
  copyButtonText: string;
  copyButtonSuccessText: string;
};

export type ThemeName = "light" | "dark";

export type Theme = {
  name: ThemeName;
  colors: ThemeColors;
};

export type ThemeContextValue = {
  theme: Theme;
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
};
