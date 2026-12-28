import { X } from "lucide-react-native";
import React, { memo } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

import { FilterIcon, SearchIcon } from "@/assets/svg";
import { InputField } from "@/components/common";
import { useTranslation } from "@/localization";
import { radius, sizes, spacing, useTheme } from "@/theme";

export type HistorySearchBarProps = {
  value: string;
  filtersActive: boolean;
  onChangeText: (text: string) => void;
  onFilterPress: () => void;
};

const SEARCH_ICON_SIZE = sizes.iconMd;
const FILTER_ICON_SIZE = sizes.iconLg;

/**
 * History search field + filter button row (shared InputField + search icon).
 */
const HistorySearchBar = ({
  value,
  filtersActive,
  onChangeText,
  onFilterPress,
}: HistorySearchBarProps) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const hasSearchValue = value.trim().length > 0;

  /** Clears the search field. */
  const handleClearSearch = () => {
    onChangeText("");
  };

  return (
    <View style={styles.searchRow}>
      <InputField
        autoCapitalize="none"
        autoCorrect={false}
        containerStyle={styles.searchField}
        inputContainerStyle={styles.searchInputContainer}
        leftIcon={
          <SearchIcon
            color={colors.placeholder}
            height={SEARCH_ICON_SIZE}
            width={SEARCH_ICON_SIZE}
          />
        }
        onChangeText={onChangeText}
        onRightIconPress={hasSearchValue ? handleClearSearch : undefined}
        placeholder={t("historySearchPlaceholder")}
        placeholderTextColor={colors.placeholder}
        returnKeyType="search"
        rightIcon={
          hasSearchValue ? (
            <X
              color={colors.placeholder}
              size={SEARCH_ICON_SIZE}
              strokeWidth={2}
            />
          ) : undefined
        }
        value={value}
      />

      <TouchableOpacity
        accessibilityLabel={t("historyFilterTitle")}
        accessibilityRole="button"
        activeOpacity={0.7}
        onPress={onFilterPress}
        style={[
          styles.filterButton,
          {
            backgroundColor: filtersActive
              ? colors.selectedBackground
              : colors.card,
            borderColor: filtersActive
              ? colors.selectedBorder
              : colors.borderLight,
          },
        ]}
      >
        <FilterIcon
          color={colors.white}
          height={FILTER_ICON_SIZE}
          width={FILTER_ICON_SIZE}
        />
      </TouchableOpacity>
    </View>
  );
};

export default memo(HistorySearchBar);

const styles = StyleSheet.create({
  filterButton: {
    alignItems: "center",
    borderRadius: radius.md,
    borderWidth: 1,
    height: sizes.inputHeight,
    justifyContent: "center",
    width: sizes.inputHeight,
  },
  searchField: {
    flex: 1,
    maxWidth: "100%",
  },
  searchInputContainer: {
    maxWidth: "100%",
  },
  searchRow: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing.sm,
    marginBottom: spacing.xxs,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxs,
  },
});
