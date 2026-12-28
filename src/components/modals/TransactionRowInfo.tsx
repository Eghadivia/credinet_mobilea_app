/* eslint-disable react-native/no-inline-styles */
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { RegularText, SemiBoldText } from "@/components/common";
import { spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils";

type TransactionRowInfoProps = {
  label: string;
  value?: string;
  labelColor?: string;
  valueColor?: string;
  borderColor?: string;
  valueComponent?: React.ReactNode;
  hideBorder?: boolean;
  onPress?: () => void;
};

/**
 * Show a single row of transaction information.
 */
const TransactionRowInfo = ({
  label,
  value,
  labelColor,
  valueColor,
  borderColor,
  valueComponent,
  hideBorder = false,
  onPress,
}: TransactionRowInfoProps) => {
  const { colors } = useTheme();

  const content = (
    <>
      <RegularText
        text={label}
        color={labelColor ?? colors.textSecondary}
        style={styles.label}
      />

      {valueComponent ?? (
        <SemiBoldText
          text={value ?? ""}
          color={valueColor ?? colors.textPrimary}
          style={styles.value}
          textAlign="right"
        />
      )}
    </>
  );

  const rowStyle = [
    styles.row,
    {
      borderBottomColor: borderColor ?? colors.borderLight,
      borderBottomWidth: hideBorder ? 0 : 1,
    },
  ];

  if (onPress) {
    return (
      <TouchableOpacity
        accessibilityRole="button"
        activeOpacity={0.7}
        onPress={onPress}
        style={rowStyle}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return <View style={rowStyle}>{content}</View>;
};

export default TransactionRowInfo;

const styles = StyleSheet.create({
  label: {
    flexShrink: 0,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    marginRight: spacing.sm,
    maxWidth: "42%",
  },
  row: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: spacing.lg,
    paddingVertical: scaleSize(14),
  },
  value: {
    flex: 1,
    flexShrink: 1,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
  },
});
