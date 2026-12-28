/* eslint-disable react-native/no-color-literals */
import { StyleSheet } from "react-native";

import { fontFamily, spacing } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

const LOGO_WIDTH = scaleSize(115);
const LOGO_HEIGHT = scaleSize(38);
const CARD_HEIGHT = scaleSize(98);

const styles = StyleSheet.create({
  addFundsHeading: {
    color: "#FFFFFF",
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(18),
    letterSpacing: 0.2,
    lineHeight: scaleSize(24),
  },
  addFundsSection: {
    marginBottom: scaleSize(16),
    marginTop: scaleSize(24),
  },
  addFundsSubtitle: {
    color: "rgba(255, 255, 255, 0.76)",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(13),
    lineHeight: scaleSize(19),
    marginTop: scaleSize(8),
  },
  amountText: {
    color: "#FFFFFF",
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(28),
    letterSpacing: 0.3,
    lineHeight: scaleSize(34),
    marginTop: scaleSize(4),
  },
  cardContent: {
    alignItems: "center",
    bottom: 0,
    elevation: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    left: 0,
    paddingHorizontal: scaleSize(20),
    position: "absolute",
    right: 0,
    top: 0,
    zIndex: 20,
  },
  container: {
    flex: 1,
  },
  emptyAccountsCard: {
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    borderColor: "rgba(255, 255, 255, 0.12)",
    borderRadius: scaleSize(16),
    borderWidth: 1,
    justifyContent: "center",
    marginBottom: scaleSize(16),
    paddingHorizontal: scaleSize(20),
    paddingVertical: scaleSize(22),
  },
  emptyAccountsText: {
    color: "rgba(255, 255, 255, 0.7)",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(13),
    lineHeight: scaleSize(18),
    textAlign: "center",
  },
  headerBar: {
    paddingHorizontal: spacing.xl,
  },
  insufficientBanner: {
    backgroundColor: "#FFFBEB",
    borderColor: "#FDE047",
    borderRadius: scaleSize(14),
    borderWidth: 1,
    marginTop: scaleSize(16),
    paddingHorizontal: scaleSize(18),
    paddingVertical: scaleSize(14),
  },
  insufficientText: {
    color: "#92400E",
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(12),
    lineHeight: scaleSize(17),
    marginTop: scaleSize(4),
  },
  insufficientTitle: {
    color: "#78350F",
    fontFamily: fontFamily.bold,
    fontSize: scaleSize(14),
    lineHeight: scaleSize(19),
  },
  label: {
    color: "rgba(255, 255, 255, 0.9)",
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(13),
    lineHeight: scaleSize(18),
  },
  logo: {
    height: LOGO_HEIGHT,
    width: LOGO_WIDTH,
  },
  scrollContent: {
    paddingHorizontal: spacing.xl,
    paddingTop: scaleSize(14),
  },
  scrollView: {
    flex: 1,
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
  textColumn: {
    flex: 1,
    justifyContent: "center",
  },
  walletCard: {
    borderRadius: scaleSize(16),
    height: CARD_HEIGHT,
    overflow: "hidden",
    position: "relative",
    width: "100%",
  },
  walletIconWrap: {
    alignItems: "center",
    justifyContent: "center",
    marginLeft: scaleSize(16),
  },
});

export default styles;
