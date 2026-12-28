import React, { memo } from "react";
import {
  ScrollView,
  type StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  type ViewStyle,
} from "react-native";

import { BoldText, RegularText } from "@/components/common";
import { radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils";

type QuickSelectionValue = string | number;

export type QuickSelectionCardProps<T extends QuickSelectionValue> = {
  data: readonly T[];
  selectedValue?: T | null;
  onSelect: (value: T) => void;
  disabled?: boolean;
  prefix?: string;
  renderLabel?: (value: T) => string;
  contentContainerStyle?: StyleProp<ViewStyle>;
};

/**
 * Horizontal quick selection chips.
 * Renders a reusable list of selectable chips for predefined values.
 */
const QuickSelectionCard = <T extends QuickSelectionValue>({
  data,
  selectedValue,
  onSelect,
  disabled = false,
  prefix = "",
  renderLabel,
  contentContainerStyle,
}: QuickSelectionCardProps<T>) => {
  const { colors } = useTheme();

  return (
    <ScrollView
      horizontal
      nestedScrollEnabled
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[styles.container, contentContainerStyle]}
    >
      {data.map((item) => {
        const isSelected = selectedValue === item;

        return (
          <TouchableOpacity
            key={String(item)}
            activeOpacity={0.7}
            accessibilityRole="button"
            accessibilityState={{ selected: isSelected }}
            disabled={disabled}
            onPress={() => onSelect(item)}
            style={[
              styles.chip,
              {
                backgroundColor: isSelected ? colors.primary : colors.white,
                borderColor: isSelected
                  ? colors.rechargeChipBorderSelected
                  : colors.inputBorder,
              },
            ]}
          >
            <View style={styles.content}>
              {prefix ? (
                <BoldText
                  text={prefix}
                  color={isSelected ? colors.white : colors.primary}
                  style={styles.prefixText}
                />
              ) : null}

              <RegularText
                text={renderLabel ? renderLabel(item) : String(item)}
                color={isSelected ? colors.white : colors.rechargeChipText}
                style={styles.text}
              />
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

export default memo(QuickSelectionCard) as typeof QuickSelectionCard;

const styles = StyleSheet.create({
  chip: {
    alignItems: "center",
    borderRadius: radius.sm,
    borderWidth: 1,
    flexDirection: "row",
    justifyContent: "center",
    paddingHorizontal: scaleSize(14),
    paddingVertical: scaleSize(6),
  },

  container: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
    marginTop: spacing.sm,
    paddingRight: spacing.sm,
  },

  content: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "center",
  },

  prefixText: {
    fontSize: scaleSize(16),
    lineHeight: scaleSize(18),
    marginRight: spacing.xs,
  },

  text: {
    fontSize: scaleSize(16),
    includeFontPadding: false,
    lineHeight: scaleSize(18),
  },
});
