// Recharge Tab Keys

export const RechargeTab = {
  SELF_RECHARGE: {
    key: "selfRecharge",
    title: "Self Recharge",
  },
  SEND_TO_OTHERS: {
    key: "sendToOthers",
    title: "Send to others",
  },
} as const;

export type RechargeTabKey =
  (typeof RechargeTab)[keyof typeof RechargeTab]["key"];

// Settings Tab Keys

export const SettingsTab = {
  PROFILE: {
    key: "profile",
    title: "Profile",
  },
  SECURITY: {
    key: "security",
    title: "Security",
  },
} as const;

export type SettingsTabKey =
  (typeof SettingsTab)[keyof typeof SettingsTab]["key"];

// History filter date field keys

export const HistoryDateField = {
  FROM: {
    key: "from",
    title: "From",
  },
  TO: {
    key: "to",
    title: "To",
  },
} as const;

export type HistoryDateFieldKey =
  (typeof HistoryDateField)[keyof typeof HistoryDateField]["key"];

// Transaction status tone keys

export const TransactionStatusTone = {
  SUCCESS: "success",
  PENDING: "pending",
  FAILED: "failed",
  NEUTRAL: "neutral",
} as const;

export type TransactionStatusToneKey =
  (typeof TransactionStatusTone)[keyof typeof TransactionStatusTone];

/** API transaction `status` & `paymentStatus` values used for mapping. */
export const TransactionStatus = {
  SUCCESS: "SUCCESS",
  SUCCESSFUL: "SUCCESSFUL",
  PAID: "PAID",
  PENDING: "PENDING",
  PROCESSING: "PROCESSING",
  INITIATED: "INITIATED",
  FAILED: "FAILED",
  FAILURE: "FAILURE",
  REFUNDED: "REFUNDED",
  CANCELLED: "CANCELLED",
  CANCELED: "CANCELED",
} as const;

export type TransactionStatusKey =
  (typeof TransactionStatus)[keyof typeof TransactionStatus];

/** Display labels for mapped transaction statuses. */
export const TransactionStatusLabel = {
  SUCCESS: "Successful",
  PENDING: "Pending",
  FAILED: "Failed",
} as const;

export type TransactionStatusLabelKey =
  (typeof TransactionStatusLabel)[keyof typeof TransactionStatusLabel];

// Payment service / flow method keys

export const PaymentMethod = {
  AIRTIME: "airtime",
  DATA: "data",
  ELECTRICITY: "electricity",
  CABLE: "cable",
  EDUCATION: "education",
  VTUGATE: "vtugate",
} as const;

export type PaymentMethodKey =
  (typeof PaymentMethod)[keyof typeof PaymentMethod];

/** Uppercase transaction / plan type labels returned by the API. */
export const PaymentMethodApiType = {
  AIRTIME: "AIRTIME",
  DATA: "DATA",
  ELECTRICITY: "ELECTRICITY",
  CABLE: "CABLE",
} as const;

export type PaymentMethodApiTypeKey =
  (typeof PaymentMethodApiType)[keyof typeof PaymentMethodApiType];

// Flutterwave checkout URL markers

/** Flutterwave hosted-checkout failure URL markers. */
export const FlutterwaveFailedUrlMarker = {
  CANCELLED: "cancelled",
  CANCELED: "canceled",
  REJECTED: "rejected",
  STATUS_FAILED: "status=failed",
  STATUS_ABANDONED: "status=abandoned",
  STATUS_CANCELLED: "status=cancelled",
  STATUS_CANCELED: "status=canceled",
} as const;

export type FlutterwaveFailedUrlMarkerKey =
  (typeof FlutterwaveFailedUrlMarker)[keyof typeof FlutterwaveFailedUrlMarker];

/** Flutterwave hosted-checkout success URL markers. */
export const FlutterwaveSuccessUrlMarker = {
  STATUS_SUCCESSFUL: "status=successful",
  STATUS_COMPLETED: "status=completed",
  REFERENCE: "reference=",
  TX_REF: "tx_ref=",
} as const;

export type FlutterwaveSuccessUrlMarkerKey =
  (typeof FlutterwaveSuccessUrlMarker)[keyof typeof FlutterwaveSuccessUrlMarker];

/** CrediNet hosts used as post-checkout redirect callbacks. */
export const MerchantCallbackHost = {
  FRONTEND: "credinetfrontend.csdevhub.com",
  API: "credinet.csdevhub.com",
  CREDINET_NET: "credinet.net",
  PAYMENT_SUCCESS: "payment-success",
} as const;

export type MerchantCallbackHostKey =
  (typeof MerchantCallbackHost)[keyof typeof MerchantCallbackHost];

export const CheckoutOutcome = {
  SUCCESS: "success",
  FAILED: "failed",
} as const;

export type CheckoutOutcomeKey =
  (typeof CheckoutOutcome)[keyof typeof CheckoutOutcome];

export const AuthFlow = {
  REGISTER: "register",
  FORGOT_PASSWORD: "forgotPassword",
} as const;

export type AuthFlowKey = (typeof AuthFlow)[keyof typeof AuthFlow];

export const WebViewOriginWhitelist = ["https://*", "http://*"] as const;
