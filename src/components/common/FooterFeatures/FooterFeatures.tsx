/* eslint-disable indent */
import React, { memo, useMemo } from "react";
import { StyleSheet, View } from "react-native";

import {
  DivideLineIcon,
  ReliableIcon,
  SecureShieldIcon,
  TrustedIcon,
} from "@/assets/svg";
import { useTranslation } from "@/localization";
import { fontFamily, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

import { CaptionSmall, SemiBoldText } from "../Text";

// Scaled icon dimensions
const FOOTER_FEATURE_ICON_HEIGHT = scaleSize(22);
const FOOTER_FEATURE_ICON_WIDTH = scaleSize(18);

export type FooterFeatureItemData = {
  description: string;
  icon: React.ReactNode;
  title: string;
};

type FooterFeatureItemProps = {
  data: FooterFeatureItemData;
  isCenter?: boolean;
  isLast?: boolean;
  showDivider?: boolean;
};

/**
 * One equal-width footer slot: divider, icon, then left-aligned title and subtitle.
 */
const FooterFeatureItem = memo(
  ({ data, isCenter, isLast, showDivider }: FooterFeatureItemProps) => {
    const { colors } = useTheme();

    return (
      <View
        style={[
          styles.itemContainer,
          isCenter && styles.itemContainerCenter,
          isLast && styles.itemContainerLast,
        ]}
      >
        {showDivider ? (
          <DivideLineIcon
            height={scaleSize(15)}
            style={styles.divider}
            width={scaleSize(1)}
          />
        ) : null}
        <View style={styles.iconWrap}>{data.icon}</View>
        <View style={styles.content}>
          <SemiBoldText
            color={colors.textPrimary}
            numberOfLines={1}
            style={styles.title}
            text={data.title}
            textAlign="left"
          />
          <CaptionSmall
            color={colors.textPrimary}
            numberOfLines={2}
            style={styles.description}
            text={data.description}
            textAlign="left"
          />
        </View>
      </View>
    );
  },
);

FooterFeatureItem.displayName = "FooterFeatureItem";

/**
 * Splash/auth footer: three equal 33.33% columns with the same left-aligned layout.
 */
const FooterFeatures = () => {
  const { t } = useTranslation();

  const data = useMemo<FooterFeatureItemData[]>(
    () => [
      {
        icon: (
          <TrustedIcon
            height={FOOTER_FEATURE_ICON_HEIGHT}
            width={FOOTER_FEATURE_ICON_WIDTH}
          />
        ),
        title: t("splashTrustedTitle"),
        description: t("splashTrustedSubtitle"),
      },
      {
        icon: (
          <SecureShieldIcon
            height={FOOTER_FEATURE_ICON_HEIGHT}
            width={FOOTER_FEATURE_ICON_WIDTH}
          />
        ),
        title: t("splashSecureTitle"),
        description: t("splashSecureSubtitle"),
      },
      {
        icon: (
          <ReliableIcon
            height={FOOTER_FEATURE_ICON_HEIGHT}
            width={FOOTER_FEATURE_ICON_WIDTH}
          />
        ),
        title: t("splashReliableTitle"),
        description: t("splashReliableSubtitle"),
      },
    ],
    [t],
  );

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        {data.map((item, index) => (
          <View key={`${item.title}-${index}`} style={styles.sectionSlot}>
            <FooterFeatureItem
              data={item}
              isCenter={index === 1}
              isLast={index === data.length - 1}
              showDivider={index > 0}
            />
          </View>
        ))}
      </View>
    </View>
  );
};

export default memo(FooterFeatures);

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  content: {
    flexShrink: 1,
    justifyContent: "center",
  },
  description: {
    fontFamily: fontFamily.light,
    fontSize: scaleSize(9),
    letterSpacing: 0.2,
    lineHeight: scaleSize(10),
    opacity: 0.85,
  },
  divider: {
    marginRight: spacing.md,
  },
  iconWrap: {
    alignItems: "center",
    height: scaleSize(18),
    justifyContent: "center",
    marginRight: spacing.xs,
    width: scaleSize(18),
  },
  itemContainer: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "flex-start",
    minHeight: scaleSize(40),
    width: "100%",
  },
  itemContainerCenter: {
    justifyContent: "center",
  },
  itemContainerLast: {
    justifyContent: "flex-end",
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    width: "100%",
  },
  sectionSlot: {
    // flexBasis: "33.33%",
    flexGrow: 0,
    flexShrink: 0,
    width: "33.33%",
  },
  title: {
    fontSize: scaleSize(11),
    letterSpacing: 0.2,
    lineHeight: scaleSize(12),
  },
});
