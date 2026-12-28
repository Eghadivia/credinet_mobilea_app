import HistoryScreen from "@/containers/auth/historyTab/history/HistoryScreen";
import HomeScreen from "@/containers/auth/homeTab/home/HomeScreen";
import TransactionHistoryScreen from "@/containers/auth/homeTab/transactionHistory/TransactionHistoryScreen";
import CablePlanScreen from "@/containers/auth/paymentTab/cablePlan/CablePlanScreen";
import CableProviderScreen from "@/containers/auth/paymentTab/cableProvider/CableProviderScreen";
import CableValidateScreen from "@/containers/auth/paymentTab/cableValidate/CableValidateScreen";
import DataProviderScreen from "@/containers/auth/paymentTab/dataProvider/DataProviderScreen";
import EducationServiceScreen from "@/containers/auth/paymentTab/educationService/EducationServiceScreen";
import MeterDetailScreen from "@/containers/auth/paymentTab/meterDetail/MeterDetailScreen";
import NetworkProviderScreen from "@/containers/auth/paymentTab/networkProvider/NetworkProviderScreen";
import PaymentScreen from "@/containers/auth/paymentTab/payment/PaymentScreen";
import PaystackCheckoutScreen from "@/containers/auth/paymentTab/paystackCheckout/PaystackCheckoutScreen";
import PricingDetailsScreen from "@/containers/auth/paymentTab/pricingDetails/PricingDetailsScreen";
import RechargeAmountScreen from "@/containers/auth/paymentTab/rechargeAmount/RechargeAmountScreen";
import SelectRechargeScreen from "@/containers/auth/paymentTab/selectRecharge/SelectRechargeScreen";
import SettingsScreen from "@/containers/auth/settingsTab/settings/SettingsScreen";
import WalletScreen from "@/containers/auth/walletTab/wallet/WalletScreen";
import LegalContentScreen from "@/containers/legalContent/LegalContentScreen";
import SplashScreen from "@/containers/splash/SplashScreen";
import ForgotPasswordScreen from "@/containers/unAuth/forgotPassword/ForgotPasswordScreen";
import LoginScreen from "@/containers/unAuth/login/LoginScreen";
import OnboardingScreen from "@/containers/unAuth/onboarding/OnboardingScreen";
import OtpVerificationScreen from "@/containers/unAuth/otpVerification/OtpVerificationScreen";
import RegisterScreen from "@/containers/unAuth/register/RegisterScreen";
import ResetPasswordScreen from "@/containers/unAuth/resetPassword/ResetPasswordScreen";
import AuthStack from "@/navigation/AuthStack";
import BottomNavigator from "@/navigation/BottomNavigator";
import RouteEnum from "@/navigation/RouteEnum";
import HistoryTabStack from "@/navigation/tabs/HistoryTabStack";
import HomeTabStack from "@/navigation/tabs/HomeTabStack";
import PaymentTabStack from "@/navigation/tabs/PaymentTabStack";
import SettingsTabStack from "@/navigation/tabs/SettingsTabStack";
import WalletTabStack from "@/navigation/tabs/WalletTabStack";
import UnAuthStack from "@/navigation/UnAuthStack";

const RouteNames = {
  // Root flow screens
  splash: { name: RouteEnum.SPLASH, component: SplashScreen },
  auth: { name: RouteEnum.AUTH, component: AuthStack },
  unAuth: { name: RouteEnum.UN_AUTH, component: UnAuthStack },

  // Stack-level screens
  tabs: { name: RouteEnum.TABS, component: BottomNavigator },
  onboarding: { name: RouteEnum.ONBOARDING, component: OnboardingScreen },
  login: { name: RouteEnum.LOGIN, component: LoginScreen },
  register: { name: RouteEnum.REGISTER, component: RegisterScreen },
  forgotPassword: {
    name: RouteEnum.FORGOT_PASSWORD,
    component: ForgotPasswordScreen,
  },
  otpVerification: {
    name: RouteEnum.OTP_VERIFICATION,
    component: OtpVerificationScreen,
  },
  resetPassword: {
    name: RouteEnum.RESET_PASSWORD,
    component: ResetPasswordScreen,
  },
  legalContent: {
    name: RouteEnum.LEGAL_CONTENT,
    component: LegalContentScreen,
  },
  home: { name: RouteEnum.HOME, component: HomeScreen },
  payment: { name: RouteEnum.PAYMENT, component: PaymentScreen },
  history: { name: RouteEnum.HISTORY, component: HistoryScreen },
  transactionHistory: {
    name: RouteEnum.TRANSACTION_HISTORY,
    component: TransactionHistoryScreen,
  },
  networkProvider: {
    name: RouteEnum.NETWORK_PROVIDER,
    component: NetworkProviderScreen,
  },
  dataProvider: {
    name: RouteEnum.DATA_PROVIDER,
    component: DataProviderScreen,
  },
  meterDetail: {
    name: RouteEnum.METER_DETAIL,
    component: MeterDetailScreen,
  },
  cableProvider: {
    name: RouteEnum.CABLE_PROVIDER,
    component: CableProviderScreen,
  },
  cableValidate: {
    name: RouteEnum.CABLE_VALIDATE,
    component: CableValidateScreen,
  },
  cablePlan: {
    name: RouteEnum.CABLE_PLAN,
    component: CablePlanScreen,
  },
  educationService: {
    name: RouteEnum.EDUCATION_SERVICE,
    component: EducationServiceScreen,
  },
  pricingDetails: {
    name: RouteEnum.EDUCATION_PRICING_DETAILS,
    component: PricingDetailsScreen,
  },
  selectRecharge: {
    name: RouteEnum.SELECT_RECHARGE,
    component: SelectRechargeScreen,
  },
  rechargeAmount: {
    name: RouteEnum.RECHARGE_AMOUNT,
    component: RechargeAmountScreen,
  },
  paystackCheckout: {
    name: RouteEnum.PAYSTACK_CHECKOUT,
    component: PaystackCheckoutScreen,
  },
  settings: { name: RouteEnum.SETTINGS, component: SettingsScreen },
  wallet: { name: RouteEnum.WALLET, component: WalletScreen },

  // Bottom-tab screens
  homeTab: { name: RouteEnum.HOME_TAB, component: HomeTabStack },
  paymentTab: { name: RouteEnum.PAYMENT_TAB, component: PaymentTabStack },
  walletTab: { name: RouteEnum.WALLET_TAB, component: WalletTabStack },
  historyTab: { name: RouteEnum.HISTORY_TAB, component: HistoryTabStack },
  settingsTab: { name: RouteEnum.SETTINGS_TAB, component: SettingsTabStack },
} as const;

export default RouteNames;
