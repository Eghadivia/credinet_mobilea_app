const RouteEnum = {
  // Root flow routes
  SPLASH: "splash",
  AUTH: "auth",
  UN_AUTH: "unAuth",

  // Stack-level routes
  TABS: "tabs",
  ONBOARDING: "onboarding",
  LOGIN: "login",
  REGISTER: "register",
  FORGOT_PASSWORD: "forgotPassword",
  OTP_VERIFICATION: "otpVerification",
  RESET_PASSWORD: "resetPassword",
  HOME: "home",
  PAYMENT: "payment",
  HISTORY: "history",
  TRANSACTION_HISTORY: "transactionHistory",
  NETWORK_PROVIDER: "networkProvider",
  DATA_PROVIDER: "dataProvider",
  METER_DETAIL: "meterDetail",
  CABLE_PROVIDER: "cableProvider",
  CABLE_VALIDATE: "cableValidate",
  CABLE_PLAN: "cablePlan",
  EDUCATION_SERVICE: "educationService",
  EDUCATION_PRICING_DETAILS: "pricingDetails",
  SELECT_RECHARGE: "selectRecharge",
  RECHARGE_AMOUNT: "rechargeAmount",
  PAYSTACK_CHECKOUT: "paystackCheckout",
  SETTINGS: "settings",
  LEGAL_CONTENT: "legalContent",
  WALLET: "wallet",

  // Bottom-tab routes
  HOME_TAB: "homeTab",
  PAYMENT_TAB: "paymentTab",
  WALLET_TAB: "walletTab",
  HISTORY_TAB: "historyTab",
  SETTINGS_TAB: "settingsTab",
} as const;

export default RouteEnum;
