import { ArrowUpRight } from "lucide-react-native";
import React, { memo } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { IconBadge, RegularText, SemiBoldText } from "@/components/common";
import { renderHomeCategoryIcon } from "@/containers/auth/homeTab/home/homeCategoryIcon";
import {
  getPaymentServicCardStyle,
  type PaymentServiceItem,
} from "@/containers/auth/paymentTab/payment/payment.types";
import { radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type PaymentServiceCardProps = {
  item: PaymentServiceItem;
  onPress?: () => void;
};

const CARD_HEIGHT = scaleSize(75);
const CARD_WIDTH = scaleSize(350);
const ICON_SIZE = scaleSize(45);
const SERVICE_ICON_SIZE = scaleSize(20);
const ARROW_CIRCLE = scaleSize(25);
const ARROW_ICON = scaleSize(15);

/**
 * Payment category list row — icon, title/subtitle, primary arrow CTA.
 */
const PaymentServiceCard = ({ item, onPress }: PaymentServiceCardProps) => {
  const { colors } = useTheme();
  const categoryStyle = getPaymentServicCardStyle(colors);

  return (
    <TouchableOpacity
      accessibilityRole="button"
      activeOpacity={0.7}
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: colors.quickServicesTrayBackground,
          borderColor: colors.quickServicesTrayBorder,
        },
      ]}
    >
      <IconBadge
        backgroundColor={categoryStyle.backgroundColor}
        icon={renderHomeCategoryIcon(
          item.category,
          categoryStyle.iconColor,
          SERVICE_ICON_SIZE,
        )}
        size={ICON_SIZE}
      />

      <View style={styles.textBlock}>
        <SemiBoldText
          color={colors.white}
          numberOfLines={1}
          style={styles.title}
          text={item.title}
        />
        <RegularText
          color={colors.white}
          numberOfLines={2}
          style={styles.subtitle}
          text={item.subtitle}
        />
      </View>

      <View
        style={[
          styles.arrowCircle,
          {
            backgroundColor: colors.primary,
          },
        ]}
      >
        <ArrowUpRight
          color={colors.white}
          size={ARROW_ICON}
          strokeWidth={2.5}
        />
      </View>
    </TouchableOpacity>
  );
};

export default memo(PaymentServiceCard);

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
    marginBottom: scaleSize(10),
    maxWidth: CARD_WIDTH,
    paddingHorizontal: spacing.md,
    width: "100%",
  },
  subtitle: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(18),
  },
  textBlock: {
    flex: 1,
    minWidth: 0,
  },
  title: {
    fontSize: scaleSize(17),
    letterSpacing: 0.2,
    lineHeight: scaleSize(20),
  },
});
