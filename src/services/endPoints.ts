// Grouped Endpoints
export const ENDPOINTS = {
  // Base Server URLs
  // API_BASE_URL: "http://192.168.11.196:3135/",
  API_BASE_URL: "https://credinet.csdevhub.com/",
  // API_BASE_URL: "https://api.credinet.net/",

  
  AUTH: {
    LOGIN: "auth/login",
    LOGOUT: "auth/logout",
    REGISTER: "auth/register",
    VERIFY_OTP: "auth/otp-verification",
    RESEND_RESET_OTP: "auth/resend-reset-otp",
    RESET_PASSWORD: "auth/reset-password",
    CHANGE_PASSWORD: "auth/change-password",
    FORGOT_PASSWORD: "auth/forgot-password",
    REFRESH_TOKEN: "auth/refresh",
    ABOUT_ME: "auth/me",
    UPDATE_PROFILE: "auth/update-profile",
    DELETE_ACCOUNT: "auth/delete-account",
    BIOMETRIC_REGISTER: "auth/biometric/register",
    BIOMETRIC_CHALLENGE: "auth/biometric/challenge",
    BIOMETRIC_LOGIN: "auth/biometric/login",
    BIOMETRIC_REVOKE: "auth/biometric/revoke",
  },

  TRANSACTION: {
    ALL: "transactions",
    BY_REFERENCE: "transactions/by-reference",
    RECEIPTS_ALL: "transactions/receipts/all",
  },

  WALLET: {
    GET_WALLET: "wallet",
    LEDGER: "wallet/ledger",
    KYC: "wallet/kyc",
    SIMULATE_FUNDING: "wallet/simulate-funding",
  },

  AIR_TIME: {
    PURCHASE: "airtime",
  },

  DATA: {
    PURCHASE: "data",
    TYPES: "data/types",
    PLANS: "data/plans",
  },

  ELECTRICITY: {
    BILLERS: "electricity/billers",
    VALIDATE: "electricity/validate",
    PAY: "electricity",
  },

  CABLE: {
    PROVIDERS: "cable/providers",
    VALIDATE: "cable/validate",
    PAY: "cable",
  },

  EDUCATION: {
    AVAILABILITY: "utility-provider/active",
    SERVICES: "education/services",
    PRICE: "education/price",
    PAYMENT: "education",
  },
};
