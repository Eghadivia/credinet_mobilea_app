import React, { memo, type ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { BoldText, MediumText } from "@/components/common";
import { useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type TrasactionInfoCardProps = {
  caption: string;
  icon: ReactNode;
  label: string;
  value: string;
};

const ICON_SIZE = scaleSize(36);
/**
 * Compact home stats card — icon + label / value / caption.
 */
const TrasactionInfoCard = ({
  caption,
  icon,
  label,
  value,
}: TrasactionInfoCardProps) => {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.inputBackground,
          borderColor: colors.transactionInfoCardBorder,
        },
      ]}
    >
      <View style={styles.cardContent}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: colors.transactionInfoIconBg },
          ]}
        >
          {icon}
        </View>

        <View style={styles.textCol}>
          <MediumText
            color={colors.passwordIcon}
            style={styles.label}
            text={label}
          />
          <BoldText
            color={colors.inputText}
            ellipsizeMode="tail"
            style={styles.value}
            text={value}
          />

          <MediumText
            color={colors.passwordIcon}
            ellipsizeMode="tail"
            style={styles.caption}
            text={caption}
          />
        </View>
      </View>
    </View>
  );
};

export default memo(TrasactionInfoCard);

const styles = StyleSheet.create({
  caption: {
    flex: 1,
    fontSize: scaleSize(13),
    lineHeight: scaleSize(14),
    marginTop: scaleSize(2),
  },
  card: {
    borderRadius: scaleSize(16),
    borderWidth: scaleSize(1),
    flex: 1,
  },
  cardContent: {
    alignItems: "center",
    flex: 1,
    flexDirection: "row",
    gap: scaleSize(4),
    padding: scaleSize(9),
  },
  iconContainer: {
    alignItems: "center",
    borderRadius: scaleSize(100),
    height: ICON_SIZE,
    justifyContent: "center",
    width: ICON_SIZE,
  },
  label: {
    flex: 1,
    fontSize: scaleSize(13),
    letterSpacing: 0.2,
    lineHeight: scaleSize(13),
  },
  textCol: {
    flex: 1,
    flexShrink: 1,
    justifyContent: "center",
    minWidth: 0,
  },
  value: {
    flex: 1,
    fontSize: scaleSize(17),
    letterSpacing: 0.2,
    lineHeight: scaleSize(18),
    marginTop: scaleSize(1),
  },
});
