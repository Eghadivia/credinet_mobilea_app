import { clearAuthenticatedSession } from "./clearAuthenticatedSession";
import { useAppDispatch, useAppSelector } from "./hooks";
import {
  useRegisterBiometricMutation,
  useRevokeBiometricMutation,
} from "./query/auth/biometrics/biometricsAuthApi";
import {
  useBiometricLoginMutation,
  useGetBiometricChallengeMutation,
} from "./query/auth/biometrics/biometricsLoginApi";
import { useChangePasswordMutation } from "./query/auth/changePassword/changePasswordApi";
import { useDeleteAccountMutation } from "./query/auth/deleteAccount/deleteAccountApi";
import {
  useGetEducationServiceQuery,
  useLazyGetEducationServiceQuery,
} from "./query/auth/educationService/educationServiceApi";
import { useForgotPasswordMutation } from "./query/auth/forgotPassword/forgotPasswordApi";
import { useLoginMutation } from "./query/auth/login/loginApi";
import { useLogoutMutation } from "./query/auth/logout/logoutApi";
import { useRegisterMutation } from "./query/auth/register/registerApi";
import { useResendResetOtpMutation } from "./query/auth/resendResetOtp/resendResetOtpApi";
import { useResetPasswordMutation } from "./query/auth/resetPassword/resetPasswordApi";
import { useVerifyOtpMutation } from "./query/auth/verifyOtp/verifyOtpApi";
import { useGetAboutMeQuery } from "./query/user/aboutMe/aboutMeApi";
import { useAirtimeMutation } from "./query/user/airtime/airtimeApi";
import { useGetAllReceiptsMutation } from "./query/user/allReceipts/allReceiptsApi";
import {
  useGetCableProvidersQuery,
  useLazyGetCableProvidersQuery,
} from "./query/user/cableProvider/cableProviderApi";
import { useCableSubscriptionPurchaseApiMutation } from "./query/user/cableSubscriptionPurchase/cableSubscriptionPurchaseApi";
import {
  useGetDataPlansQuery,
  useLazyGetDataPlansQuery,
} from "./query/user/dataPlans/dataPlansApi";
import { useDataPurchaseMutation } from "./query/user/dataPurchase/dataPurchaseApi";
import { useLazyGetDataTypesQuery } from "./query/user/dataTypes/dataTypesApi";
import { useGetEducationAvailabilityApiMeQuery } from "./query/user/educationAvailability/educationAvailabilityApi";
import { useEducationPaymentApiMutation } from "./query/user/educationPayment/educationPaymentApi";
import {
  useGetEducationPriceQuery,
  useLazyGetEducationPriceQuery,
} from "./query/user/educationPrice/educationPriceApi";
import {
  useGetElectricityBillersQuery,
  useLazyGetElectricityBillersQuery,
} from "./query/user/electricityBillers/electricityBillersApi";
import { useElectricityPurchaseMutation } from "./query/user/electricityPurchase/electricityPurchaseApi";
import { useValidateElectricityMeterMutation } from "./query/user/electricityValidate/electricityValidateApi";
import {
  useGetTransactionByReferenceQuery,
  useLazyGetTransactionByReferenceQuery,
} from "./query/user/transactionByReference/transactionByReferenceApi";
import { useGetTransactionByIdQuery } from "./query/user/transactionDetails/transactionDetailsApi";
import { useGetTransactionReceiptMutation } from "./query/user/transactionReceipt/transactionReceiptApi";
import {
  useGetTransactionsQuery,
  useLazyGetTransactionsQuery,
} from "./query/user/transactions/transactionsApi";
import { useUpdateProfileMutation } from "./query/user/updateProfile/updateProfileApi";
import {
  useGetWalletLedgerQuery,
  useGetWalletQuery,
  useLazyGetWalletLedgerQuery,
  useLazyGetWalletQuery,
  useSimulateWalletFundingMutation,
  useVerifyWalletKycMutation,
  walletApi,
} from "./query/user/wallet/walletApi";
import { setAppReady } from "./slices/appSlice";
import {
  clearError,
  clearSession,
  setAuthError,
  setSession,
  updateSessionTokens,
} from "./slices/authSlice";
import { setLanguage, toggleLanguage } from "./slices/languageSlice";
import { hideAppModal, showAppModal } from "./slices/modalSlice";
import { setIsDark, toggleTheme } from "./slices/themeSlice";
import { clearUser, setUser } from "./slices/userSlice";
import { store } from "./store";
import {
  INITIAL_FORGOT_PASSWORD_FORM,
  INITIAL_FORGOT_PASSWORD_VALIDATION,
  INITIAL_LOGIN_FORM,
  INITIAL_LOGIN_VALIDATION,
  INITIAL_OTP_VERIFICATION_VALIDATION,
  INITIAL_REGISTER_FORM,
  INITIAL_REGISTER_VALIDATION,
  INITIAL_RESET_PASSWORD_FORM,
  INITIAL_RESET_PASSWORD_VALIDATION,
  OTP_CELL_COUNT,
} from "./types";

export type {
  BiometricChallengeRequest,
  BiometricChallengeResponse,
  BiometricLoginRequest,
  BiometricRegisterRequest,
  BiometricRegisterResponse,
  BiometricRevokeRequest,
  BiometricRevokeResponse,
} from "./query/auth/biometrics/types";
export type {
  DeleteAccountResponse,
  IDeleteAccount,
} from "./query/auth/deleteAccount/types";
export type {
  GetWalletLedgerParams,
  GetWalletLedgerResponse,
  VerifyWalletKycParams,
  WalletAccount,
  WalletLedgerItem,
  WalletLedgerPagination,
  WalletResponse,
} from "./query/user/wallet/types";
export type { AuthState } from "./slices/authSlice";
export type { AppModalVariant } from "./slices/modalSlice.types";
export type { User } from "./slices/userSlice";
export type { AppDispatch, RootState } from "./store";
export type {
  ForgotPasswordFormState,
  ForgotPasswordValidationState,
  LoginFormState,
  LoginValidationState,
  OtpVerificationValidationState,
  RegisterFormState,
  RegisterValidationState,
  ResetPasswordFormState,
  ResetPasswordValidationState,
  ValidationErrorKey,
} from "./types";

export {
  clearAuthenticatedSession,
  clearError,
  clearSession,
  clearUser,
  hideAppModal,
  INITIAL_FORGOT_PASSWORD_FORM,
  INITIAL_FORGOT_PASSWORD_VALIDATION,
  INITIAL_LOGIN_FORM,
  INITIAL_LOGIN_VALIDATION,
  INITIAL_OTP_VERIFICATION_VALIDATION,
  INITIAL_REGISTER_FORM,
  INITIAL_REGISTER_VALIDATION,
  INITIAL_RESET_PASSWORD_FORM,
  INITIAL_RESET_PASSWORD_VALIDATION,
  OTP_CELL_COUNT,
  setAppReady,
  setAuthError,
  setIsDark,
  setLanguage,
  setSession,
  setUser,
  showAppModal,
  store,
  toggleLanguage,
  toggleTheme,
  updateSessionTokens,
  useAirtimeMutation,
  useAppDispatch,
  useAppSelector,
  useBiometricLoginMutation,
  useCableSubscriptionPurchaseApiMutation,
  useChangePasswordMutation,
  useDataPurchaseMutation,
  useDeleteAccountMutation,
  useEducationPaymentApiMutation,
  useElectricityPurchaseMutation,
  useForgotPasswordMutation,
  useGetAboutMeQuery,
  useGetAllReceiptsMutation,
  useGetBiometricChallengeMutation,
  useGetCableProvidersQuery,
  useGetDataPlansQuery,
  useGetEducationAvailabilityApiMeQuery,
  useGetEducationPriceQuery,
  useGetEducationServiceQuery,
  useGetElectricityBillersQuery,
  useGetTransactionByIdQuery,
  useGetTransactionByReferenceQuery,
  useGetTransactionReceiptMutation,
  useGetTransactionsQuery,
  useGetWalletLedgerQuery,
  useGetWalletQuery,
  useLazyGetCableProvidersQuery,
  useLazyGetDataPlansQuery,
  useLazyGetDataTypesQuery,
  useLazyGetEducationPriceQuery,
  useLazyGetEducationServiceQuery,
  useLazyGetElectricityBillersQuery,
  useLazyGetTransactionByReferenceQuery,
  useLazyGetTransactionsQuery,
  useLazyGetWalletLedgerQuery,
  useLazyGetWalletQuery,
  useLoginMutation,
  useLogoutMutation,
  useRegisterBiometricMutation,
  useRegisterMutation,
  useResendResetOtpMutation,
  useResetPasswordMutation,
  useRevokeBiometricMutation,
  useSimulateWalletFundingMutation,
  useUpdateProfileMutation,
  useValidateElectricityMeterMutation,
  useVerifyOtpMutation,
  useVerifyWalletKycMutation,
  walletApi,
};
