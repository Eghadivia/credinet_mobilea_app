import { Check, Headphones, ShieldCheck, Zap } from "lucide-react-native";
import React, { type ReactNode } from "react";

import type {
  HomeFeatureBadgeItem,
  HomeQuickActionCategory,
  HomeTransactionCategory,
} from "@/containers/auth/homeTab/home/home.types";
import type { TranslationKey } from "@/localization/types";
import { scaleSize } from "@/utils/responsiveSize";

const TRANSACTION_TITLE_KEYS: Record<HomeTransactionCategory, TranslationKey> =
  {
    airtime: "homeAirtimePurchase",
    data: "homeDataPurchase",
    electricity: "homeElectricityPurchase",
    cable: "homeCablePurchase",
    education: "homeEducation",
    vtugate: "homeVtugate",
  };

const QUICK_ACTION_TITLE_KEYS: Record<HomeQuickActionCategory, TranslationKey> =
  {
    airtime: "homeAirtime",
    data: "homeData",
    electricity: "homeElectricity",
    cable: "homeCable",
    education: "homeEducation",
    vtugate: "homeVtugate",
  };

const QUICK_ACTION_SUBTITLE_KEYS: Record<
  HomeQuickActionCategory,
  TranslationKey
> = {
  airtime: "homeAirtimeSubtitle",
  data: "homeDataSubtitle",
  electricity: "homeElectricitySubtitle",
  cable: "homeCableSubtitle",
  education: "homeEducationSubtitle",
  vtugate: "homeVtugateSubtitle",
};

const FEATURE_BADGE_LABEL_KEYS: Record<
  HomeFeatureBadgeItem["iconType"],
  TranslationKey
> = {
  check: "homeBadgeFastSecure",
  lightning: "homeBadgeInstant",
  support: "homeBadgeSupport",
  secure: "homeBadgeFullySecure",
};

/**
 * Builds a full display name from about-me profile fields.
 */
export const getDisplayName = (firstName?: string, lastName?: string): string =>
  [firstName, lastName].filter(Boolean).join(" ").trim();

/**
 * Resolves the i18n title key for a home transaction category.
 */
export const getTransactionTitleKey = (
  category: HomeTransactionCategory,
): TranslationKey => TRANSACTION_TITLE_KEYS[category];

/**
 * Resolves quick-action title and subtitle translation keys.
 */
export const getQuickActionLabelKeys = (
  category: HomeQuickActionCategory,
): { titleKey: TranslationKey; subtitleKey: TranslationKey } => ({
  titleKey: QUICK_ACTION_TITLE_KEYS[category],
  subtitleKey: QUICK_ACTION_SUBTITLE_KEYS[category],
});

/**
 * Resolves the feature badge label translation key.
 */
export const getFeatureBadgeLabelKey = (
  iconType: HomeFeatureBadgeItem["iconType"],
): TranslationKey => FEATURE_BADGE_LABEL_KEYS[iconType];

/**
 * Renders read-only home feature-badge icons (Lucide on primary circle).
 */
export const getFeatureBadgeIcon = (
  iconType: HomeFeatureBadgeItem["iconType"],
  color: string,
): ReactNode => {
  const iconSize = scaleSize(14);
  const iconProps = { color, size: iconSize, strokeWidth: 2 };

  switch (iconType) {
    case "lightning":
      return <Zap {...iconProps} />;
    case "support":
      return <Headphones {...iconProps} />;
    case "secure":
      return <ShieldCheck {...iconProps} />;
    case "check":
    default:
      return <Check {...iconProps} />;
  }
};

/**
 * Returns true when a query error should be shown (settled failure).
 */
export const isSettledQueryError = (
  isError: boolean,
  isLoading: boolean,
  isFetching: boolean,
  error: unknown,
): boolean => isError && !isLoading && !isFetching && Boolean(error);
