import type { HomeFeatureBadgeItem, HomeQuickActionItem } from "./home.types";

/** Quick-action cards shown on the home dashboard. */
export const HOME_QUICK_ACTIONS: HomeQuickActionItem[] = [
  {
    id: "airtime",
    category: "airtime",
    title: "Airtime",
    subtitle: "Instant top-ups",
  },
  {
    id: "data",
    category: "data",
    title: "Data",
    subtitle: "Stay connected",
  },
  {
    id: "electricity",
    category: "electricity",
    title: "Electricity",
    subtitle: "Power your home",
  },
  {
    id: "cable",
    category: "cable",
    title: "Cable TV",
    subtitle: "Entertainment",
  },
  {
    id: "education",
    category: "education",
    title: "Education",
    subtitle: "Buy exam pins",
  },
];

/** Trust and delivery highlight chips below quick actions. */
export const HOME_FEATURE_BADGES: HomeFeatureBadgeItem[] = [
  {
    id: "fast-secure",
    label: "Fast, Secure & Reliable",
    iconType: "check",
  },
  {
    id: "instant",
    label: "Instant Delivery",
    iconType: "lightning",
  },
  {
    id: "support",
    label: "24/7 Customer Support",
    iconType: "support",
  },
  {
    id: "secure",
    label: "100% Secure",
    iconType: "secure",
  },
];
