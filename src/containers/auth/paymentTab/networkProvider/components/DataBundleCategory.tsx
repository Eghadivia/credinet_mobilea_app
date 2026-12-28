import { MoveRight } from "lucide-react-native";
import React, { memo } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { PrimaryButton, RegularText, SemiBoldText } from "@/components/common";
import type { DataType } from "@/redux/query/user/dataTypes/types";
import { radius, spacing, type ThemeColors, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type DataBundleCategoryProps = {
  options: DataType[];
  selectedServiceId: string | null;
  onSelect: (item: DataType) => void;
  onContinue: () => void;
  continueLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
};

/**
 * Resolves chip fill, border, and label color for selected vs idle state.
 */
const getDataTypeChipAppearance = (
  isSelected: boolean,
  colors: ThemeColors,
) => ({
  chipStyle: {
    backgroundColor: isSelected ? colors.primary : colors.white,
    borderColor: isSelected
      ? colors.rechargeChipBorderSelected
      : colors.inputBorder,
  },
  labelColor: isSelected ? colors.white : colors.rechargeChipText,
});

/**
 * Bundle category panel — data type chips + Continue CTA below providers.
 */
const DataBundleCategory = ({
  options,
  selectedServiceId,
  onSelect,
  onContinue,
  continueLabel,
  eyebrow,
  title,
  subtitle,
}: DataBundleCategoryProps) => {
  const { colors } = useTheme();
  const canContinue = selectedServiceId != null;

  return (
    <View style={styles.wrap}>
      <View
        style={[
          styles.panel,
          {
            borderColor: colors.borderLight,
          },
        ]}
      >
        <RegularText
          color={colors.white}
          style={styles.eyebrow}
          text={eyebrow}
        />
        <SemiBoldText
          color={colors.primary}
          style={styles.title}
          text={title}
        />
        <RegularText
          color={colors.white}
          style={styles.subtitle}
          text={subtitle}
        />

        <View style={styles.chipRow}>
          {options.map((item) => {
            const isSelected = item.serviceId === selectedServiceId;
            const { chipStyle, labelColor } = getDataTypeChipAppearance(
              isSelected,
              colors,
            );

            return (
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityState={{ selected: isSelected }}
                activeOpacity={0.7}
                key={item.serviceId}
                onPress={() => onSelect(item)}
                style={[styles.chip, chipStyle]}
              >
                <RegularText
                  color={labelColor}
                  numberOfLines={1}
                  style={styles.chipLabel}
                  text={item.label}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <PrimaryButton
        buttonStyle={styles.continueButton}
        disabled={!canContinue}
        onPress={onContinue}
        rightIcon={<MoveRight color={colors.white} />}
        title={continueLabel}
      />
    </View>
  );
};

export default memo(DataBundleCategory);

const styles = StyleSheet.create({
  chip: {
    borderRadius: radius.sm,
    borderWidth: scaleSize(1),
    padding: scaleSize(4),
  },
  chipLabel: {
    fontSize: scaleSize(15),
    letterSpacing: 0.2,
    lineHeight: scaleSize(18),
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: spacing.sm,
    marginTop: spacing.lg,
  },
  continueButton: {
    alignSelf: "center",
    marginTop: spacing.lg,
    maxWidth: "100%",
  },
  eyebrow: {
    fontSize: scaleSize(16),
    letterSpacing: 1,
    lineHeight: scaleSize(18),
    marginBottom: spacing.xs,
    textTransform: "uppercase",
  },
  panel: {
    borderRadius: radius.lg,
    borderWidth: scaleSize(1),
    padding: spacing.lg,
    width: "100%",
  },
  subtitle: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(20),
    marginTop: spacing.xs,
  },
  title: {
    fontSize: scaleSize(22),
    letterSpacing: 0.2,
    lineHeight: scaleSize(26),
  },
  wrap: {
    marginTop: spacing.xl,
    maxWidth: scaleSize(350),
    width: "100%",
  },
});
