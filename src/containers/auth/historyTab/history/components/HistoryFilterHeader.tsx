import { X } from "lucide-react-native";
import React, { type FC } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { HeadingM } from "@/components/common";
import { useTranslation } from "@/localization";
import { radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils";

interface IHistoryFilterHeaderProps {
  onClose: () => void;
}

/**
 * History Filter Header and modal close button
 */
const HistoryFilterHeader: FC<IHistoryFilterHeaderProps> = ({ onClose }) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  return (
    <View>
      <View style={styles.handleRow}>
        <View
          style={[styles.handle, { backgroundColor: colors.borderLight }]}
        />
      </View>

      <View style={styles.headerRow}>
        <HeadingM color={colors.textPrimary} text={t("historyFilterTitle")} />

        <TouchableOpacity
          accessibilityLabel={t("cancel")}
          accessibilityRole="button"
          activeOpacity={0.7}
          hitSlop={8}
          onPress={onClose}
          style={[
            styles.closeButton,
            {
              backgroundColor: colors.background,
              borderColor: colors.borderLight,
            },
          ]}
        >
          <X color={colors.white} size={scaleSize(20)} strokeWidth={2.5} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default HistoryFilterHeader;

const styles = StyleSheet.create({
  closeButton: {
    alignItems: "center",
    borderRadius: radius.full,
    borderWidth: 1,
    height: scaleSize(36),
    justifyContent: "center",
    width: scaleSize(36),
  },

  handle: {
    borderRadius: radius.xs,
    height: scaleSize(4),
    width: scaleSize(40),
  },

  handleRow: {
    alignItems: "center",
    marginBottom: spacing.md,
  },
  headerRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: spacing.lg,
  },
});
