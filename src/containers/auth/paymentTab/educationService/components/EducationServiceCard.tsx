import { ArrowUpRight } from "lucide-react-native";
import React, { useMemo } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { IconBadge, RegularText, SemiBoldText } from "@/components/common";
import { type IEducationService } from "@/redux/query/auth/educationService/types";
import { radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils";

export type EducationServiceCardProps = {
  item: IEducationService;
  selected?: boolean;
  onPress?: () => void;
};

/**
 * Education service card component.
 *
 * Displays the education service name, education type,
 * service logo text, and navigation action.
 */
const EducationServiceCard = ({
  item,
  onPress,
  selected,
}: EducationServiceCardProps) => {
  const { colors } = useTheme();

  /**
   * Generates a short three-character label from the service name.
   */
  const logoText = useMemo(
    () => item.name.slice(0, 3).toUpperCase(),
    [item.name],
  );

  const borderColor = selected
    ? colors.primary
    : colors.quickServicesTrayBorder;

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
          borderColor,
        },
      ]}
    >
      <IconBadge
        backgroundColor={colors.white}
        borderRadius={radius.md}
        icon={
          <SemiBoldText
            color={colors.inputText}
            style={styles.logoText}
            text={logoText}
          />
        }
        size={scaleSize(42)}
      />
      <View style={styles.textBlock}>
        <SemiBoldText
          color={colors.white}
          style={styles.name}
          text={item.name.toUpperCase()}
        />
        <RegularText
          color={colors.white}
          style={styles.subtitle}
          text={item.eduType}
        />
      </View>
      <View style={[styles.arrowCircle, { backgroundColor: colors.primary }]}>
        <ArrowUpRight
          color={colors.white}
          size={scaleSize(15)}
          strokeWidth={2.5}
        />
      </View>
    </TouchableOpacity>
  );
};

export default EducationServiceCard;

const styles = StyleSheet.create({
  arrowCircle: {
    alignItems: "center",
    borderRadius: radius.full,
    height: scaleSize(25),
    justifyContent: "center",
    width: scaleSize(25),
  },
  card: {
    alignItems: "center",
    alignSelf: "center",
    borderRadius: scaleSize(16),
    borderWidth: scaleSize(1),
    flexDirection: "row",
    gap: spacing.md,
    maxWidth: scaleSize(350),
    minHeight: scaleSize(75),
    padding: scaleSize(14),
    width: "100%",
  },
  logoText: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
  },
  name: {
    fontSize: scaleSize(18),
    letterSpacing: 0.2,
    lineHeight: scaleSize(20),
  },
  subtitle: {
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
