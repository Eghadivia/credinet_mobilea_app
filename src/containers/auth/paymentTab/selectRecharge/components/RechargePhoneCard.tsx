import { MoveRight } from "lucide-react-native";
import React, { memo, type ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { HorizontalLineIcon } from "@/assets/svg";
import { PrimaryButton, RegularText, SemiBoldText } from "@/components/common";
import { spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type RechargePhoneCardProps = {
  title: string;
  subtitle: string;
  continueLabel: string;
  onContinue: () => void;
  continueDisabled?: boolean;
  children: ReactNode;
};

const TITLE_DIVIDER_WIDTH = scaleSize(69);

/**
 * Shared Enter Phone Number panel — Settings Security header typography/alignment.
 */
const RechargePhoneCard = ({
  title,
  subtitle,
  continueLabel,
  onContinue,
  continueDisabled = false,
  children,
}: RechargePhoneCardProps) => {
  const { colors } = useTheme();

  return (
    <View style={styles.panel}>
      <View style={styles.header}>
        <SemiBoldText
          color={colors.primary}
          style={styles.sectionTitle}
          text={title}
          textAlign="center"
        />

        <HorizontalLineIcon
          height={scaleSize(1)}
          style={styles.divider}
          width={TITLE_DIVIDER_WIDTH}
        />

        <RegularText
          color={colors.white}
          style={styles.subtitle}
          text={subtitle}
          textAlign="center"
        />
      </View>

      <View style={styles.form}>{children}</View>

      <PrimaryButton
        buttonStyle={styles.continueButton}
        disabled={continueDisabled}
        onPress={onContinue}
        rightIcon={<MoveRight color={colors.white} />}
        title={continueLabel}
      />
    </View>
  );
};

export default memo(RechargePhoneCard);

const styles = StyleSheet.create({
  continueButton: {
    alignSelf: "stretch",
    maxWidth: "100%",
    width: "100%",
  },
  divider: {
    alignSelf: "center",
    marginVertical: spacing.md,
  },
  form: {
    marginBottom: spacing.xl,
    marginTop: spacing.xl,
    width: "100%",
  },
  header: {
    alignItems: "center",
    width: "100%",
  },
  panel: {
    alignSelf: "stretch",
    paddingVertical: spacing.xl,
    width: "100%",
  },
  sectionTitle: {
    fontSize: scaleSize(22),
    width: "100%",
  },
  subtitle: {
    fontSize: scaleSize(16),
    maxWidth: scaleSize(320),
    paddingHorizontal: spacing.md,
  },
});
