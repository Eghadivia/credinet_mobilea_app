import { Check, Copy } from "lucide-react-native";
import React, { memo } from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

import { useTranslation } from "@/localization";
import { fontFamily, radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type CopyButtonProps = {
  value: string;
  isCopied?: boolean;
  onPress: (value: string) => void;
  accessibilityLabel?: string;
};

const ICON_SIZE = scaleSize(13);

/**
 * Compact white pill Copy button matching the web receipt/modal design.
 */
const CopyButton = ({
  value,
  isCopied = false,
  onPress,
  accessibilityLabel,
}: CopyButtonProps) => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  const iconColor = isCopied
    ? colors.copyButtonSuccessText
    : colors.copyButtonText;

  return (
    <TouchableOpacity
      accessibilityLabel={accessibilityLabel ?? `${t("copy")} ${value}`}
      accessibilityRole="button"
      activeOpacity={0.75}
      onPress={() => onPress(value)}
      style={[
        styles.button,
        {
          backgroundColor: colors.copyButtonBackground,
          borderColor: colors.copyButtonBorder,
        },
      ]}
    >
      {isCopied ? (
        <Check color={iconColor} size={ICON_SIZE} strokeWidth={2.5} />
      ) : (
        <Copy color={iconColor} size={ICON_SIZE} strokeWidth={2.2} />
      )}
      <Text style={[styles.label, { color: iconColor }]}>
        {isCopied ? t("copied") : t("copy")}
      </Text>
    </TouchableOpacity>
  );
};

export default memo(CopyButton);

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    borderRadius: radius.sm,
    borderWidth: 1,
    flexDirection: "row",
    gap: scaleSize(5),
    paddingHorizontal: spacing.sm,
    paddingVertical: scaleSize(5),
  },
  label: {
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(12),
    lineHeight: scaleSize(16),
  },
});
