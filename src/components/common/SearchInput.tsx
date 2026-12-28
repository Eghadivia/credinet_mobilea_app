import { X } from "lucide-react-native";
import React from "react";
import { type StyleProp, StyleSheet, type ViewStyle } from "react-native";

import { SearchIcon } from "@/assets/svg";
import { InputField } from "@/components/common";
import { useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

interface SearchInputProps {
  value: string;
  hasSearchQuery: boolean;
  onChangeText: (value: string) => void;
  onClear: () => void;
  placeholder: string;
  containerStyle?: StyleProp<ViewStyle>;
}

/**
 * Common Search Input field
 */
const SearchInput = ({
  value,
  hasSearchQuery,
  onChangeText,
  onClear,
  placeholder,
  containerStyle,
}: SearchInputProps) => {
  const { colors } = useTheme();
  const SEARCH_ICON_SIZE = scaleSize(20);

  return (
    <InputField
      autoCapitalize="none"
      autoCorrect={false}
      containerStyle={[styles.searchField, containerStyle]}
      inputContainerStyle={[
        styles.searchInputContainer,
        {
          backgroundColor: colors.inputBackground,
          borderColor: colors.inputBorder,
        },
      ]}
      leftIcon={
        <SearchIcon
          color={colors.primary}
          height={SEARCH_ICON_SIZE}
          width={SEARCH_ICON_SIZE}
        />
      }
      leftIconContainerStyle={styles.searchIconSlot}
      onChangeText={onChangeText}
      onRightIconPress={hasSearchQuery ? onClear : undefined}
      placeholder={placeholder}
      returnKeyType="search"
      rightIcon={
        hasSearchQuery ? (
          <X
            color={colors.placeholder}
            size={SEARCH_ICON_SIZE}
            strokeWidth={2}
          />
        ) : undefined
      }
      value={value}
    />
  );
};

export default SearchInput;

const styles = StyleSheet.create({
  searchField: {
    alignSelf: "center",
    marginTop: scaleSize(16),
    maxWidth: scaleSize(350),
    width: "100%",
  },
  searchIconSlot: {
    height: scaleSize(20),
    width: scaleSize(20),
  },
  searchInputContainer: {
    borderRadius: scaleSize(10),
    borderWidth: 1,
    height: scaleSize(46),
    maxWidth: scaleSize(350),
  },
});
