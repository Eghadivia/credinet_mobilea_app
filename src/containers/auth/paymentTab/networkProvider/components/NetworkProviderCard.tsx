import { ArrowUpRight } from "lucide-react-native";
import React, { memo, type ReactNode } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { AirtelIcon, GloIcon, Mobile9Icon, MtnIcon } from "@/assets/svg";
import { IconBadge, RegularText, SemiBoldText } from "@/components/common";
import type { NetworkProviderItem } from "@/containers/auth/paymentTab/networkProvider/networkProvider.types";
import { radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type NetworkProviderCardProps = {
  item: NetworkProviderItem;
  name: string;
  subtitle: string;
  onPress?: () => void;
  /** Highlights the row with a primary border when selected (data flow). */
  selected?: boolean;
};

/** Network provider list row — matches PaymentServiceCard (@ 390pt). */
const CARD_HEIGHT = scaleSize(75);
const CARD_WIDTH = scaleSize(350);
const LOGO_TILE = scaleSize(45);
const LOGO_GLYPH = scaleSize(22);
const ARROW_CIRCLE = scaleSize(25);
const ARROW_ICON = scaleSize(15);

/**
 * Renders the SVG logo for a network provider.
 */
const renderProviderLogo = (id: NetworkProviderItem["id"]): ReactNode => {
  switch (id) {
    case "mtn":
      return <MtnIcon height={LOGO_GLYPH} width={LOGO_GLYPH} />;
    case "airtel":
      return <AirtelIcon height={LOGO_GLYPH} width={LOGO_GLYPH} />;
    case "9mobile":
      return <Mobile9Icon height={LOGO_GLYPH} width={LOGO_GLYPH} />;
    case "glo":
      return <GloIcon height={LOGO_GLYPH} width={LOGO_GLYPH} />;
    default:
      return null;
  }
};

/**
 * Selectable network provider row — logo, name/subtitle, primary arrow CTA.
 */
const NetworkProviderCard = ({
  item,
  name,
  subtitle,
  onPress,
  selected = false,
}: NetworkProviderCardProps) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityState={{ selected }}
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: colors.quickServicesTrayBackground,
          borderColor: selected
            ? colors.primary
            : colors.quickServicesTrayBorder,
        },
      ]}
    >
      <IconBadge
        backgroundColor={colors.providerIconBackground}
        borderRadius={radius.md}
        icon={renderProviderLogo(item.id)}
        size={LOGO_TILE}
      />

      <View style={styles.textBlock}>
        <SemiBoldText
          color={colors.white}
          numberOfLines={1}
          style={styles.name}
          text={name}
        />
        <RegularText
          color={colors.white}
          numberOfLines={1}
          style={styles.subtitle}
          text={subtitle}
        />
      </View>

      <View style={[styles.arrowCircle, { backgroundColor: colors.primary }]}>
        <ArrowUpRight
          color={colors.white}
          size={ARROW_ICON}
          strokeWidth={2.5}
        />
      </View>
    </TouchableOpacity>
  );
};

export default memo(NetworkProviderCard);

const styles = StyleSheet.create({
  arrowCircle: {
    alignItems: "center",
    borderRadius: radius.full,
    height: ARROW_CIRCLE,
    justifyContent: "center",
    width: ARROW_CIRCLE,
  },
  card: {
    alignItems: "center",
    alignSelf: "center",
    borderRadius: scaleSize(16),
    borderWidth: scaleSize(1),
    flexDirection: "row",
    gap: spacing.md,
    height: CARD_HEIGHT,
    maxWidth: CARD_WIDTH,
    paddingHorizontal: spacing.md,
    width: "100%",
  },
  name: {
    // fontSize: scaleSize(14),
    fontSize: scaleSize(17),
    lineHeight: scaleSize(18),
  },
  subtitle: {
    // fontSize: scaleSize(12),
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
    marginTop: spacing.xxs,
  },
  textBlock: {
    flex: 1,
    minWidth: 0,
  },
});
