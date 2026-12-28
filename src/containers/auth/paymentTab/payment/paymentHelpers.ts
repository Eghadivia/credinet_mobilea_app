import type { PaymentServiceCategory } from "@/containers/auth/paymentTab/payment/payment.types";
import type { TranslationKey } from "@/localization/types";
import { PaymentMethod } from "@/utils/globalTypes";

/**
 * Resolves translated title and subtitle for a payment service category.
 */
export const getPaymentCopy = (
  category: PaymentServiceCategory,
  t: (key: TranslationKey) => string,
): { title: string; subtitle: string } => {
  switch (category) {
    case PaymentMethod.AIRTIME:
      return {
        title: t("paymentAirtimeTitle"),
        subtitle: t("paymentAirtimeSubtitle"),
      };
    case PaymentMethod.DATA:
      return {
        title: t("paymentDataTitle"),
        subtitle: t("paymentDataSubtitle"),
      };
    case PaymentMethod.ELECTRICITY:
      return {
        title: t("paymentElectricityTitle"),
        subtitle: t("paymentElectricitySubtitle"),
      };
    case PaymentMethod.CABLE:
      return {
        title: t("paymentCableTitle"),
        subtitle: t("paymentCableSubtitle"),
      };
    case PaymentMethod.EDUCATION:
      return {
        title: t("paymentEducationTitle"),
        subtitle: t("paymentEducationSubtitle"),
      };
    default:
      return { title: "", subtitle: "" };
  }
};
