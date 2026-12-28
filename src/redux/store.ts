import { configureStore } from "@reduxjs/toolkit";

import { persistListener } from "./middleware/persistListener";
import { biometricsAuthApi } from "./query/auth/biometrics/biometricsAuthApi";
import { biometricsLoginApi } from "./query/auth/biometrics/biometricsLoginApi";
import { changePasswordApi } from "./query/auth/changePassword/changePasswordApi";
import { deleteAccountApi } from "./query/auth/deleteAccount/deleteAccountApi";
import { educationServiceApi } from "./query/auth/educationService/educationServiceApi";
import { forgotPasswordApi } from "./query/auth/forgotPassword/forgotPasswordApi";
import { loginApi } from "./query/auth/login/loginApi";
import { logoutApi } from "./query/auth/logout/logoutApi";
import { registerApi } from "./query/auth/register/registerApi";
import { resendResetOtpApi } from "./query/auth/resendResetOtp/resendResetOtpApi";
import { resetPasswordApi } from "./query/auth/resetPassword/resetPasswordApi";
import { verifyOtpApi } from "./query/auth/verifyOtp/verifyOtpApi";
import { aboutMeApi } from "./query/user/aboutMe/aboutMeApi";
import { airtimeApi } from "./query/user/airtime/airtimeApi";
import { allReceiptsApi } from "./query/user/allReceipts/allReceiptsApi";
import { cableProviderApi } from "./query/user/cableProvider/cableProviderApi";
import { cableSubscriptionPurchaseApi } from "./query/user/cableSubscriptionPurchase/cableSubscriptionPurchaseApi";
import { cableValidateApi } from "./query/user/cableValidate/cableValidateApi";
import { dataPlansApi } from "./query/user/dataPlans/dataPlansApi";
import { dataPurchaseApi } from "./query/user/dataPurchase/dataPurchaseApi";
import { dataTypesApi } from "./query/user/dataTypes/dataTypesApi";
import { educationAvailabilityApi } from "./query/user/educationAvailability/educationAvailabilityApi";
import { educationPaymentApi } from "./query/user/educationPayment/educationPaymentApi";
import { educationPriceApi } from "./query/user/educationPrice/educationPriceApi";
import { electricityBillersApi } from "./query/user/electricityBillers/electricityBillersApi";
import { electricityPurchaseApi } from "./query/user/electricityPurchase/electricityPurchaseApi";
import { electricityValidateApi } from "./query/user/electricityValidate/electricityValidateApi";
import { transactionByReferenceApi } from "./query/user/transactionByReference/transactionByReferenceApi";
import { transactionDetailsApi } from "./query/user/transactionDetails/transactionDetailsApi";
import { transactionReceiptApi } from "./query/user/transactionReceipt/transactionReceiptApi";
import { transactionsApi } from "./query/user/transactions/transactionsApi";
import { updateProfileApi } from "./query/user/updateProfile/updateProfileApi";
import { walletApi } from "./query/user/wallet/walletApi";
import { appReducer } from "./slices/appSlice";
import { authReducer } from "./slices/authSlice";
import { languageReducer } from "./slices/languageSlice";
import { modalReducer } from "./slices/modalSlice";
import { themeReducer } from "./slices/themeSlice";
import { userReducer } from "./slices/userSlice";

const listenerMiddleware = persistListener.middleware;

export const store = configureStore({
  reducer: {
    // Redux Slices
    app: appReducer,
    auth: authReducer,
    language: languageReducer,
    modal: modalReducer,
    theme: themeReducer,
    user: userReducer,

    // Auth APIs
    [loginApi.reducerPath]: loginApi.reducer,
    [logoutApi.reducerPath]: logoutApi.reducer,
    [registerApi.reducerPath]: registerApi.reducer,
    [verifyOtpApi.reducerPath]: verifyOtpApi.reducer,
    [resendResetOtpApi.reducerPath]: resendResetOtpApi.reducer,
    [resetPasswordApi.reducerPath]: resetPasswordApi.reducer,
    [forgotPasswordApi.reducerPath]: forgotPasswordApi.reducer,
    [changePasswordApi.reducerPath]: changePasswordApi.reducer,
    [deleteAccountApi.reducerPath]: deleteAccountApi.reducer,
    [biometricsAuthApi.reducerPath]: biometricsAuthApi.reducer,
    [biometricsLoginApi.reducerPath]: biometricsLoginApi.reducer,

    // User APIs
    [aboutMeApi.reducerPath]: aboutMeApi.reducer,
    [updateProfileApi.reducerPath]: updateProfileApi.reducer,
    [walletApi.reducerPath]: walletApi.reducer,

    // Airtime APIs
    [airtimeApi.reducerPath]: airtimeApi.reducer,

    // Data APIs
    [dataTypesApi.reducerPath]: dataTypesApi.reducer,
    [dataPlansApi.reducerPath]: dataPlansApi.reducer,
    [dataPurchaseApi.reducerPath]: dataPurchaseApi.reducer,

    // Electricity APIs
    [electricityBillersApi.reducerPath]: electricityBillersApi.reducer,
    [electricityValidateApi.reducerPath]: electricityValidateApi.reducer,
    [electricityPurchaseApi.reducerPath]: electricityPurchaseApi.reducer,

    // Cable APIs
    [cableProviderApi.reducerPath]: cableProviderApi.reducer,
    [cableValidateApi.reducerPath]: cableValidateApi.reducer,
    [cableSubscriptionPurchaseApi.reducerPath]:
      cableSubscriptionPurchaseApi.reducer,

    // Education APIs
    [educationAvailabilityApi.reducerPath]: educationAvailabilityApi.reducer,
    [educationServiceApi.reducerPath]: educationServiceApi.reducer,
    [educationPriceApi.reducerPath]: educationPriceApi.reducer,
    [educationPaymentApi.reducerPath]: educationPaymentApi.reducer,

    // Transaction APIs
    [transactionsApi.reducerPath]: transactionsApi.reducer,
    [transactionByReferenceApi.reducerPath]: transactionByReferenceApi.reducer,
    [transactionDetailsApi.reducerPath]: transactionDetailsApi.reducer,
    [allReceiptsApi.reducerPath]: allReceiptsApi.reducer,
    [transactionReceiptApi.reducerPath]: transactionReceiptApi.reducer,
  },
  /**
   * middleware for the store
   */
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().prepend(listenerMiddleware).concat(
      // Auth APIs
      loginApi.middleware,
      logoutApi.middleware,
      registerApi.middleware,
      verifyOtpApi.middleware,
      resendResetOtpApi.middleware,
      resetPasswordApi.middleware,
      forgotPasswordApi.middleware,
      changePasswordApi.middleware,
      deleteAccountApi.middleware,
      biometricsAuthApi.middleware,
      biometricsLoginApi.middleware,

      // User APIs
      aboutMeApi.middleware,
      updateProfileApi.middleware,
      walletApi.middleware,

      // Airtime APIs
      airtimeApi.middleware,

      // Data APIs
      dataTypesApi.middleware,
      dataPlansApi.middleware,
      dataPurchaseApi.middleware,

      // Electricity APIs
      electricityBillersApi.middleware,
      electricityValidateApi.middleware,
      electricityPurchaseApi.middleware,

      // Cable APIs
      cableProviderApi.middleware,
      cableValidateApi.middleware,
      cableSubscriptionPurchaseApi.middleware,

      // Education APIs
      educationAvailabilityApi.middleware,
      educationServiceApi.middleware,
      educationPriceApi.middleware,
      educationPaymentApi.middleware,

      // Transaction APIs
      transactionsApi.middleware,
      transactionByReferenceApi.middleware,
      transactionDetailsApi.middleware,
      allReceiptsApi.middleware,
      transactionReceiptApi.middleware,
    ),
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
