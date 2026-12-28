import { PaymentMethod } from "@/utils/globalTypes";

import type { PaymentServiceItem } from "./payment.types";

/** Placeholder payment services until payment flows are implemented. */
export const PAYMENT_SERVICES: PaymentServiceItem[] = [
  {
    id: PaymentMethod.AIRTIME,
    category: PaymentMethod.AIRTIME,
    title: "Airtime Recharge",
    subtitle: "Top up mobile credits instantly",
  },
  {
    id: PaymentMethod.DATA,
    category: PaymentMethod.DATA,
    title: "Data Bundle Purchase",
    subtitle: "Stay connected anywhere",
  },
  {
    id: PaymentMethod.ELECTRICITY,
    category: PaymentMethod.ELECTRICITY,
    title: "Electricity Bill Payment",
    subtitle: "Power up your home or office",
  },
  {
    id: PaymentMethod.CABLE,
    category: PaymentMethod.CABLE,
    title: "Cable TV Subscription",
    subtitle: "Renew your favorite channels",
  },
  {
    id: PaymentMethod.EDUCATION,
    category: PaymentMethod.EDUCATION,
    title: "Education",
    subtitle: "Buy WAEC, NECO and exam pins",
  },
];
