import { ArrowUpRight } from "lucide-react-native";
import React, { memo } from "react";
import {
  type StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  type ViewStyle,
} from "react-native";

import { IconBadge, SemiBoldText } from "@/components/common";
import { type ICableProviderDetail } from "@/redux/query/user/cableProvider/types";
import { radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type CableProviderCardProps = {
  data: ICableProviderDetail;
  isDisable?: boolean;
  onPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
};

/** Cable provider list row — matches PaymentServiceCard padding (@ 390pt). */
const LOGO_TILE = scaleSize(42);
const ARROW_CIRCLE = scaleSize(22);
const ARROW_ICON = scaleSize(15);

/**
 * Selectable cable TV provider row — TV badge, copy, primary arrow CTA.
 */
const CableProviderCard = ({
  data,
  isDisable = false,
  onPress,
  containerStyle,
}: CableProviderCardProps) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.7}
      onPress={onPress}
      disabled={isDisable}
      style={[
        styles.card,
        {
          backgroundColor: colors.quickServicesTrayBackground,
          borderColor: colors.quickServicesTrayBorder,
        },
        containerStyle,
      ]}
    >
      <IconBadge
        backgroundColor={colors.providerIconBackground}
        borderRadius={radius.md}
        icon={
          <SemiBoldText
            color={colors.inputText}
            style={styles.tvGlyph}
            text={data.name.slice(0, 3).toUpperCase()}
          />
        }
        size={LOGO_TILE}
      />

      <View style={styles.textBlock}>
        <SemiBoldText
          color={colors.white}
          numberOfLines={1}
          style={styles.name}
          text={data?.name}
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

export default memo(CableProviderCard);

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
    marginBottom: 10,
    padding: spacing.md,
    width: "100%",
  },

  name: {
    fontSize: scaleSize(20),
    lineHeight: scaleSize(24),
    marginTop: spacing.xxs,
  },

  textBlock: {
    flex: 1,
    minWidth: 0,
  },
  tvGlyph: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
  },
});
