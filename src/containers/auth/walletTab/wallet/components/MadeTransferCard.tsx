/* eslint-disable react-native/no-color-literals */
import { CheckCircle2 } from "lucide-react-native";
import React, { memo } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { Defs, LinearGradient, Rect, Stop, Svg } from "react-native-svg";

import { useTranslation } from "@/localization";
import { fontFamily } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type MadeTransferCardProps = {
  onDone: () => void;
  isLoading?: boolean;
};

const BUTTON_RADIUS = scaleSize(20);

/**
 * "Made the transfer?" card displayed below virtual funding accounts.
 * Allows the user to refresh their wallet balance after making a bank transfer.
 */
const MadeTransferCard = ({
  onDone,
  isLoading = false,
}: MadeTransferCardProps) => {
  const { t } = useTranslation();

  return (
    <View style={styles.card}>
      {/* Title row with green check icon */}
      <View style={styles.headerRow}>
        <CheckCircle2
          color="#16A34A"
          size={scaleSize(20)}
          strokeWidth={2.4}
        />
        <Text style={styles.title}>
          {t("walletMadeTransferTitle") || "Made the transfer?"}
        </Text>
      </View>

      {/* Instructional text with bold, dark "Done" */}
      <Text style={styles.description}>
        {t("walletMadeTransferDescPrefix") ||
          "After a successful transfer, click "}
        <Text style={styles.doneInlineText}>
          {t("walletMadeTransferDone") || "Done"}
        </Text>
        {t("walletMadeTransferDescSuffix") ||
          ". This page will refresh to show your updated balance. Credits usually arrive within a few minutes."}
      </Text>

      {/* Done button with gradient pill */}
      <TouchableOpacity
        accessibilityLabel="Done - refresh wallet balance"
        accessibilityRole="button"
        activeOpacity={0.8}
        disabled={isLoading}
        onPress={onDone}
        style={styles.doneButton}
      >
        <View pointerEvents="none" style={styles.svgBackground}>
          <Svg height="100%" width="100%">
            <Defs>
              <LinearGradient
                id="doneGradient"
                x1="0%"
                x2="100%"
                y1="0%"
                y2="0%"
              >
                <Stop offset="0%" stopColor="#FE505B" />
                <Stop offset="100%" stopColor="#9C44E8" />
              </LinearGradient>
            </Defs>
            <Rect
              fill="url(#doneGradient)"
              height="100%"
              rx={BUTTON_RADIUS}
              width="100%"
            />
          </Svg>
        </View>

        {isLoading ? (
          <ActivityIndicator color="#FFFFFF" size="small" />
        ) : (
          <Text style={styles.doneText}>
            {t("walletMadeTransferDone") || "Done"}
          </Text>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default memo(MadeTransferCard);

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#F0FDF4",
    borderColor: "#BBF7D0",
    borderRadius: scaleSize(16),
    borderWidth: 1,
    marginBottom: scaleSize(16),
    marginTop: scaleSize(4),
    paddingHorizontal: scaleSize(18),
    paddingVertical: scaleSize(16),
    width: "100%",
  },
  description: {
    color: "#475569",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(13),
    lineHeight: scaleSize(19),
    marginBottom: scaleSize(16),
    marginTop: scaleSize(8),
  },
  doneButton: {
    alignItems: "center",
    alignSelf: "flex-start",
    borderRadius: BUTTON_RADIUS,
    height: scaleSize(38),
    justifyContent: "center",
    minWidth: scaleSize(96),
    overflow: "hidden",
    paddingHorizontal: scaleSize(26),
    position: "relative",
  },
  doneInlineText: {
    color: "#0F172A",
    fontFamily: fontFamily.bold,
  },
  doneText: {
    color: "#FFFFFF",
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(14),
    letterSpacing: 0.3,
  },
  headerRow: {
    alignItems: "center",
    flexDirection: "row",
  },
  svgBackground: {
    bottom: 0,
    elevation: 0,
    left: 0,
    position: "absolute",
    right: 0,
    top: 0,
    zIndex: 0,
  },
  title: {
    color: "#0F172A",
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(15),
    letterSpacing: 0.2,
    marginLeft: scaleSize(8),
  },
});
