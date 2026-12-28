import React, { memo } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useTranslation } from "@/localization";
import { fontFamily } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

import CellularSignalIcon from "./CellularSignalIcon";

export type RechargePhoneNoticeProps = {
  registeredPhone?: string;
  onPressRegisteredPhone?: () => void;
};

/**
 * Notice card displayed under the phone number input on Recharge screens:
 * shows the user's registered phone number and the important 11-digit guidance banner.
 */
const RechargePhoneNotice = ({
  registeredPhone,
  onPressRegisteredPhone,
}: RechargePhoneNoticeProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      {registeredPhone ? (
        <TouchableOpacity
          accessibilityLabel={`Your registered number is ${registeredPhone}`}
          accessibilityRole={onPressRegisteredPhone ? "button" : "text"}
          activeOpacity={onPressRegisteredPhone ? 0.7 : 1}
          disabled={!onPressRegisteredPhone}
          onPress={onPressRegisteredPhone}
          style={styles.registeredRow}
        >
          <CellularSignalIcon
            color="#FE505B"
            height={scaleSize(14)}
            width={scaleSize(14)}
          />
          <Text style={styles.registeredLabel}>
            {t("selectRechargeRegisteredNumberPrefix") || "Your registered number:"}{" "}
            <Text style={styles.registeredNumberBold}>{registeredPhone}</Text>
          </Text>
        </TouchableOpacity>
      ) : null}

      <View style={styles.importantBox}>
        <Text style={styles.importantText}>
          <Text style={styles.importantBold}>
            {t("selectRechargeImportantPrefix") || "Important:"}{" "}
          </Text>
          {t("selectRechargeImportantNotice") ||
            "always enter the full phone number including the leading 0 (11 digits, e.g. 08012345678). Do not leave out any digits."}
        </Text>
      </View>
    </View>
  );
};

export default memo(RechargePhoneNotice);

const styles = StyleSheet.create({
  container: {
    marginTop: scaleSize(10),
    width: "100%",
  },
  importantBold: {
    color: "#78350F",
    fontFamily: fontFamily.bold,
  },
  importantBox: {
    backgroundColor: "#FFFBEB",
    borderColor: "#FDE68A",
    borderRadius: scaleSize(10),
    borderWidth: 1,
    marginTop: scaleSize(12),
    paddingHorizontal: scaleSize(14),
    paddingVertical: scaleSize(12),
    width: "100%",
  },
  importantText: {
    color: "#92400E",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(12),
    lineHeight: scaleSize(17),
  },
  registeredLabel: {
    color: "rgba(255, 255, 255, 0.8)",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(13),
    marginLeft: scaleSize(6),
  },
  registeredNumberBold: {
    color: "#FFFFFF",
    fontFamily: fontFamily.bold,
  },
  registeredRow: {
    alignItems: "center",
    flexDirection: "row",
    paddingVertical: scaleSize(4),
  },
});

