import React from "react";
import { ScrollView, StyleSheet, TouchableOpacity } from "react-native";

import { LabelMedium, LabelSmall } from "@/components/common";
import { radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils";

export type ChipOption<T extends string> = {
  value: T;
  label: string;
};

type Props<T extends string> = {
  title: string;
  options: ChipOption<T>[];
  selectedValue: T;
  onSelect: (value: T) => void;
  style?: object;
};

/**
 *  Renders a single-line horizontal chip group for one filter dimension.
 */
const HistoryFilterChipGroup = <T extends string>({
  title,
  options,
  selectedValue,
  onSelect,
  style,
}: Props<T>) => {
  const { colors } = useTheme();

  return (
    <>
      <LabelMedium
        color={colors.textPrimary}
        style={[styles.sectionLabel, style]}
        text={title}
      />

      <ScrollView
        horizontal
        nestedScrollEnabled
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.chipRow}
      >
        {options.map((option) => {
          const isSelected = option.value === selectedValue;

          return (
            <TouchableOpacity
              key={option.value || "all"}
              accessibilityRole="button"
              accessibilityState={{ selected: isSelected }}
              activeOpacity={0.7}
              onPress={() => onSelect(option.value)}
              style={[
                styles.chip,
                {
                  backgroundColor: isSelected ? colors.primary : colors.white,
                  borderColor: isSelected ? colors.primary : colors.borderLight,
                },
              ]}
            >
              <LabelSmall
                color={isSelected ? colors.white : colors.tabBarInactive}
                numberOfLines={1}
                text={option.label}
                style={styles.optionText}
              />
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </>
  );
};

export default HistoryFilterChipGroup;

const styles = StyleSheet.create({
  chip: {
    borderRadius: radius.md,
    borderWidth: 1,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },

  chipRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  optionText: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
  },
  sectionLabel: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
  },
});
