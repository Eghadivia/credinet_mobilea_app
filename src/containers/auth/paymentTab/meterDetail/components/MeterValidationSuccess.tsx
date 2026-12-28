import { MoveRight } from "lucide-react-native";
import React, { memo } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { MeterValidityIcon } from "@/assets/svg";
import { PrimaryButton, RegularText, SemiBoldText } from "@/components/common";
import { MeterDetailsCard } from "@/containers/auth/paymentTab/meterDetail/components";
import type { MeterValidationDisplay } from "@/containers/auth/paymentTab/meterDetail/meterValidationHelpers";
import { useTranslation } from "@/localization";
import { spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

const SUCCESS_ICON_SIZE = scaleSize(120);

export type MeterValidationSuccessProps = {
  details: MeterValidationDisplay;
  onProceed: () => void;
  onReenterMeter: () => void;
};

/**
 * Post-validate meter confirmation — details card + proceed / re-enter.
 */
const MeterValidationSuccess = ({
  details,
  onProceed,
  onReenterMeter,
}: MeterValidationSuccessProps) => {
  const { t } = useTranslation();
  const { colors } = useTheme();

  return (
    <View style={styles.root}>
      <MeterValidityIcon height={SUCCESS_ICON_SIZE} width={SUCCESS_ICON_SIZE} />

      <SemiBoldText
        color={colors.white}
        style={styles.title}
        text={t("meterValidationSuccessTitle")}
        textAlign="center"
      />
      <RegularText
        color={colors.white}
        style={styles.subtitle}
        text={t("meterValidationSuccessSubtitle")}
        textAlign="center"
      />

      <View style={styles.cardWrap}>
        <MeterDetailsCard details={details} layout="validation" />
      </View>

      <View style={styles.reenterRow}>
        <RegularText
          color={colors.white}
          style={styles.reenterText}
          text={t("meterValidationIncorrectPrefix")}
        />
        <TouchableOpacity
          accessibilityRole="button"
          activeOpacity={0.7}
          onPress={onReenterMeter}
        >
          <RegularText
            color={colors.primary}
            style={styles.reenterLink}
            text={t("meterValidationReenterLink")}
          />
        </TouchableOpacity>
      </View>

      <PrimaryButton
        buttonStyle={styles.proceedButton}
        onPress={onProceed}
        rightIcon={<MoveRight color={colors.white} />}
        title={t("meterValidationProceedButton")}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  cardWrap: {
    marginBottom: spacing.lg,
    width: "100%",
  },
  proceedButton: {
    alignSelf: "stretch",
    maxWidth: "100%",
    width: "100%",
  },
  reenterLink: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
    textDecorationLine: "underline",
  },
  reenterRow: {
    alignItems: "center",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginBottom: spacing.xl,
  },
  reenterText: {
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: scaleSize(16),
  },
  root: {
    alignItems: "center",
    paddingHorizontal: scaleSize(6),
    paddingVertical: spacing.xl,
    width: "100%",
  },
  subtitle: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(20),
    marginBottom: spacing.xl,
    maxWidth: scaleSize(320),
    paddingHorizontal: spacing.sm,
  },
  title: {
    fontSize: scaleSize(22),
    letterSpacing: 0.2,
    lineHeight: scaleSize(26),
    marginBottom: spacing.sm,
    marginTop: spacing.lg,
    width: "100%",
  },
});

export default memo(MeterValidationSuccess);
