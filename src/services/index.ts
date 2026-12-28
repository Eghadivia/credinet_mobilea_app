import { authBaseQuery } from "./authBaseQuery";
import {
  BIOMETRIC_KEY_ALIAS,
  type BiometricAvailability,
  type BiometricDeviceMetadata,
  type BiometricKeyType,
  type BiometricPromptOutcome,
  type BiometricSignatureOutcome,
  type BiometryType,
  BiometryTypes,
  createBiometricKeyPair,
  getBiometricAvailability,
  getBiometricDeviceInfo,
  hasBiometricKeyPair,
  promptBiometricAuth,
  removeBiometricKeyPair,
  signBiometricChallenge,
} from "./biometrics";
import { ENDPOINTS } from "./endPoints";
import {
  cancelRefreshTimer,
  refreshAccessToken,
  scheduleRefresh,
} from "./tokenRefresh";
import { unAuthBaseQuery } from "./unAuthBaseQuery";

export type {
  ChangePasswordResponse,
  IChangePassword,
} from "@/redux/query/auth/changePassword/types";
export type {
  ForgotPasswordResponse,
  IForgotPassword,
} from "@/redux/query/auth/forgotPassword/types";
export type { ILogin, LoginResponse } from "@/redux/query/auth/login/types";
export type {
  RefreshTokenErrorResponse,
  RefreshTokenRequest,
  RefreshTokenResponse,
} from "@/redux/query/auth/refreshToken/types";
export type {
  IRegister,
  RegisterResponse,
} from "@/redux/query/auth/register/types";
export type {
  IResetPassword,
  ResetPasswordResponse,
} from "@/redux/query/auth/resetPassword/types";
export type {
  IVerifyOtp,
  VerifyOtpResponse,
} from "@/redux/query/auth/verifyOtp/types";

export type {
  BiometricAvailability,
  BiometricDeviceMetadata,
  BiometricKeyType,
  BiometricPromptOutcome,
  BiometricSignatureOutcome,
  BiometryType,
};

export {
  authBaseQuery,
  BIOMETRIC_KEY_ALIAS,
  BiometryTypes,
  cancelRefreshTimer,
  createBiometricKeyPair,
  ENDPOINTS,
  getBiometricAvailability,
  getBiometricDeviceInfo,
  hasBiometricKeyPair,
  promptBiometricAuth,
  refreshAccessToken,
  removeBiometricKeyPair,
  scheduleRefresh,
  signBiometricChallenge,
  unAuthBaseQuery,
};
