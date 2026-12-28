import type {
  NavigationProp,
  NavigatorScreenParams,
  ParamListBase,
  RouteProp,
} from "@react-navigation/native";

import type { PaystackCheckoutScreenParams } from "@/containers/auth/paymentTab/paystackCheckout/paystackCheckout.types";
import type { LegalContentScreenParams } from "@/containers/legalContent/legalContent.types";
import type RouteEnum from "@/navigation/RouteEnum";
import { type ICableProviderDetail } from "@/redux/query/user/cableProvider/types";
import { type ICableValidatePlan } from "@/redux/query/user/cableValidate/types";
import { type IEducationPrice } from "@/redux/query/user/educationPrice/types";
import type { AuthFlowKey, PaymentMethodKey } from "@/utils/globalTypes";

export type HomeTabStackParamList = {
  [RouteEnum.HOME]: undefined;
};

export type PaymentTabStackParamList = {
  [RouteEnum.PAYMENT]: undefined;
};

export type WalletTabStackParamList = {
  [RouteEnum.WALLET]: undefined;
};

export type RootParamList = ParamListBase & {
  // Root flow routes
  splash: undefined;
  unAuth: NavigatorScreenParams<UnAuthStackParamList> | undefined;
  auth: NavigatorScreenParams<AuthStackParamList> | undefined;

  // Stack-level routes
  onboarding: undefined;
  login: undefined;
  register: undefined;
  forgotPassword: undefined;
  otpVerification: { email: string; flow?: AuthFlowKey };
  resetPassword: { email: string };
  legalContent: LegalContentScreenParams;
  tabs: NavigatorScreenParams<TabParamList> | undefined;
  home: undefined;
  payment: undefined;
  history: undefined;
  transactionHistory: undefined;
  networkProvider: { paymentMethod?: PaymentMethodKey } | undefined;
  dataProvider: {
    paymentMethod?: PaymentMethodKey;
    providerId?: string;
    serviceId?: string;
    dataType?: string;
    dataTypeLabel?: string;
  };
  meterDetail: {
    serviceType: string;
  };
  cableProvider: undefined;
  cableValidate: { provider: ICableProviderDetail };
  cablePlan: {
    provider: ICableProviderDetail;
    smartcardNumber: string;
    plans: ICableValidatePlan[];
  };
  educationService: undefined;
  pricingDetails: { educationPrice: IEducationPrice };
  selectRecharge: {
    providerId: string;
    paymentMethod?: PaymentMethodKey;
    serviceId?: string;
    dataType?: string;
    dataTypeLabel?: string;
    planId?: string;
    planName?: string;
    planPrice?: string;
    planRecordId?: string;
    tariffTypeId?: string;
  };
  rechargeAmount: {
    phone: string;
    providerId: string;
    paymentMethod?: PaymentMethodKey;
    planPrice?: string;
    planId?: string;
    planName?: string;
    planRecordId?: string;
    serviceId?: string;
    tariffTypeId?: string;
    serviceType?: string;
    meterNumber?: string;
    customerName?: string;
    serviceAddress?: string;
  };
  paystackCheckout: PaystackCheckoutScreenParams;
  settings: undefined;
  wallet: undefined;

  // Bottom-tab routes
  homeTab: NavigatorScreenParams<HomeTabStackParamList> | undefined;
  paymentTab: NavigatorScreenParams<PaymentTabStackParamList> | undefined;
  walletTab: NavigatorScreenParams<WalletTabStackParamList> | undefined;
  historyTab: undefined;
  settingsTab: undefined;
};

export type TabParamList = Pick<
  RootParamList,
  | typeof RouteEnum.HOME_TAB
  | typeof RouteEnum.PAYMENT_TAB
  | typeof RouteEnum.HISTORY_TAB
  | typeof RouteEnum.SETTINGS_TAB
  | typeof RouteEnum.WALLET_TAB
>;

export type AuthStackParamList = Pick<
  RootParamList,
  | typeof RouteEnum.TABS
  | typeof RouteEnum.HOME
  | typeof RouteEnum.PAYMENT
  | typeof RouteEnum.HISTORY
  | typeof RouteEnum.SETTINGS
  | typeof RouteEnum.WALLET
  | typeof RouteEnum.NETWORK_PROVIDER
  | typeof RouteEnum.DATA_PROVIDER
  | typeof RouteEnum.METER_DETAIL
  | typeof RouteEnum.CABLE_PROVIDER
  | typeof RouteEnum.CABLE_VALIDATE
  | typeof RouteEnum.CABLE_PLAN
  | typeof RouteEnum.EDUCATION_SERVICE
  | typeof RouteEnum.EDUCATION_PRICING_DETAILS
  | typeof RouteEnum.SELECT_RECHARGE
  | typeof RouteEnum.RECHARGE_AMOUNT
  | typeof RouteEnum.PAYSTACK_CHECKOUT
  | typeof RouteEnum.TRANSACTION_HISTORY
>;

export type UnAuthStackParamList = Pick<
  RootParamList,
  | typeof RouteEnum.ONBOARDING
  | typeof RouteEnum.LOGIN
  | typeof RouteEnum.REGISTER
  | typeof RouteEnum.FORGOT_PASSWORD
  | typeof RouteEnum.OTP_VERIFICATION
  | typeof RouteEnum.RESET_PASSWORD
  | typeof RouteEnum.LEGAL_CONTENT
>;

export type RootStackParamList = Pick<
  RootParamList,
  typeof RouteEnum.SPLASH | typeof RouteEnum.AUTH | typeof RouteEnum.UN_AUTH
>;

export type RootStackNavigationProps<T extends keyof RootParamList> = {
  navigation: NavigationProp<RootParamList, T>;
  route: RouteProp<RootParamList, T>;
};
