import { StyleSheet } from "react-native";

import { fontFamily } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

const styles = StyleSheet.create({
  headerTitle: {
    fontFamily: fontFamily.medium,
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(32),
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: scaleSize(20),
    paddingTop: scaleSize(8),
  },
  listContentEmpty: {
    flexGrow: 1,
  },
  safeArea: {
    flex: 1,
  },
  screen: {
    flex: 1,
  },
  transactionItemDivider: {
    borderBottomWidth: 1,
  },
});

export default styles;
