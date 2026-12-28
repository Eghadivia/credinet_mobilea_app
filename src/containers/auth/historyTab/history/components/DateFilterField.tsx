import React, { type FC } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { LabelSmall, MediumText } from "@/components/common";
import { radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils";

interface IDateFilterFieldProps {
  label: string;
  value: string;
  isActive: boolean;
  onPress: () => void;
}

/**
 * Read-only date field that opens the calendar picker when pressed.
 */
const DateFilterField: FC<IDateFilterFieldProps> = ({
  label,
  value,
  isActive,
  onPress,
}) => {
  const { colors } = useTheme();
  return (
    <View style={styles.dateFieldWrap}>
      <LabelSmall
        color={colors.textSecondary}
        style={styles.fieldLabel}
        text={label}
      />
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityState={{ selected: isActive }}
        activeOpacity={0.7}
        onPress={onPress}
        style={[
          styles.dateField,
          {
            backgroundColor: colors.inputBackground,
            borderColor: isActive ? colors.primary : colors.inputBorder,
          },
        ]}
      >
        <MediumText
          color={colors.inputText}
          style={styles.dateFieldText}
          text={value}
        />
      </TouchableOpacity>
    </View>
  );
};

export default DateFilterField;

const styles = StyleSheet.create({
  dateField: {
    borderRadius: radius.md,
    borderWidth: 1,
    height: scaleSize(40),
    justifyContent: "center",
    paddingHorizontal: spacing.md,
  },
  dateFieldText: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
  },
  dateFieldWrap: {
    flex: 1,
  },
  fieldLabel: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    marginBottom: spacing.xs,
  },
});
