import React, { memo } from "react";
import { StyleSheet, View } from "react-native";

import { BoldText, RegularText } from "@/components/common";
import type { MeterValidationDisplay } from "@/containers/auth/paymentTab/meterDetail/meterValidationHelpers";
import { useTranslation } from "@/localization";
import { radius, spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type MeterDetailsCardLayout = "validation" | "payment";

export type MeterDetailsCardProps = {
  details: MeterValidationDisplay;
  layout?: MeterDetailsCardLayout;
};

type DetailCellProps = {
  label: string;
  value: string;
  align?: "left" | "right";
};

/**
 * One label/value cell inside the meter details card.
 */
const DetailCell = ({ label, value, align = "left" }: DetailCellProps) => {
  const { colors } = useTheme();
  const textAlign = align;

  return (
    <View style={[styles.cell, align === "right" && styles.cellRight]}>
      <RegularText
        color={colors.meterValidationCardText}
        style={styles.cellLabel}
        text={label}
        textAlign={textAlign}
      />
      <BoldText
        color={colors.meterValidationCardText}
        style={styles.cellValue}
        text={value}
        textAlign={textAlign}
      />
    </View>
  );
};

/**
 * Shared white meter details card (validation success + electricity amount).
 */
const MeterDetailsCard = ({
  details,
  layout = "validation",
}: MeterDetailsCardProps) => {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const isPaymentLayout = layout === "payment";

  return (
    <View style={[styles.card, { backgroundColor: colors.inputBackground }]}>
      <View style={styles.row}>
        <DetailCell
          label={t("meterValidationCustomerName")}
          value={details.customerName}
        />
        <DetailCell
          align="right"
          label={
            isPaymentLayout
              ? t("meterValidationServiceAddress")
              : t("meterValidationProvider")
          }
          value={isPaymentLayout ? details.serviceAddress : details.provider}
        />
      </View>

      <View
        style={[
          styles.divider,
          { backgroundColor: colors.meterValidationCardDivider },
        ]}
      />

      {isPaymentLayout ? (
        <DetailCell
          label={t("meterValidationMeterNumber")}
          value={details.meterNumber}
        />
      ) : (
        <View style={styles.row}>
          <DetailCell
            label={t("meterValidationMeterNumber")}
            value={details.meterNumber}
          />
          <DetailCell
            align="right"
            label={t("meterValidationServiceAddress")}
            value={details.serviceAddress}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    overflow: "hidden",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.lg,
    width: "100%",
  },
  cell: {
    flex: 1,
    gap: spacing.xs,
    minWidth: 0,
  },
  cellLabel: {
    fontSize: scaleSize(12),
    letterSpacing: 0.2,
    lineHeight: scaleSize(14),
    textTransform: "uppercase",
  },
  cellRight: {
    alignItems: "flex-end",
  },
  cellValue: {
    fontSize: scaleSize(18),
    letterSpacing: 0.2,
    lineHeight: scaleSize(22),
  },
  divider: {
    height: scaleSize(1),
    marginVertical: spacing.md,
    width: "100%",
  },
  row: {
    flexDirection: "row",
    gap: spacing.md,
    width: "100%",
  },
});

export default memo(MeterDetailsCard);
