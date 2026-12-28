import React from "react";
import { type StyleProp, StyleSheet, View, type ViewStyle } from "react-native";

import { LabelMedium } from "@/components/common";
import { useTranslation } from "@/localization";
import { spacing, useTheme } from "@/theme";
import { scaleSize } from "@/utils";
import {
  HistoryDateField,
  type HistoryDateFieldKey,
} from "@/utils/globalTypes";

import DateFilterField from "./DateFilterField";

type Picker = {
  dateString: string;
};

type Props = {
  activeDateField: HistoryDateFieldKey | null;
  fromPicker: Picker;
  toPicker: Picker;
  onDateFieldPress: (field: HistoryDateFieldKey) => void;
  style?: StyleProp<ViewStyle>;
};

/**
 * History Date Filter component
 */
const HistoryDateFilter = ({
  activeDateField,
  fromPicker,
  toPicker,
  onDateFieldPress,
  style,
}: Props) => {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={style}>
      <LabelMedium
        color={colors.textPrimary}
        style={styles.sectionLabel}
        text={t("historyFilterDate")}
      />

      <View style={styles.dateRow}>
        <DateFilterField
          isActive={activeDateField === HistoryDateField.FROM.key}
          label={t("historyFilterFrom")}
          value={fromPicker.dateString}
          onPress={() => onDateFieldPress(HistoryDateField.FROM.key)}
        />

        <DateFilterField
          isActive={activeDateField === HistoryDateField.TO.key}
          label={t("historyFilterTo")}
          value={toPicker.dateString}
          onPress={() => onDateFieldPress(HistoryDateField.TO.key)}
        />
      </View>
    </View>
  );
};

export default HistoryDateFilter;

const styles = StyleSheet.create({
  dateRow: {
    flexDirection: "row",
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  sectionLabel: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    marginBottom: spacing.sm,
  },
});
