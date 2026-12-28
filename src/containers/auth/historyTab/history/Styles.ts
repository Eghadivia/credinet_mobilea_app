import { StyleSheet } from "react-native";

import { scaleSize } from "@/utils/responsiveSize";

/** Screen-level styles for HistoryScreen chrome only. */
const styles = StyleSheet.create({
  headerBar: {
    paddingHorizontal: scaleSize(20),
  },
});

export default styles;
