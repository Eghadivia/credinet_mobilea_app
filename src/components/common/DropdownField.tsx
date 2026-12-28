import { Check, ChevronDown } from "lucide-react-native";
import React, { memo, useCallback, useMemo, useRef, useState } from "react";
import {
  Modal,
  type StyleProp,
  StyleSheet,
  Text,
  type TextStyle,
  TouchableOpacity,
  View,
  type ViewStyle,
} from "react-native";

import {
  fontFamily,
  radius,
  sizes,
  spacing,
  textStyles,
  useTheme,
} from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

import { CaptionSmall, FieldLabel } from "./Text";

export type DropdownOption = {
  label: string;
  value: string;
};

export type DropdownFieldProps = {
  label?: string;
  placeholder?: string;
  /** Currently selected option value. */
  value?: string;
  options?: DropdownOption[];
  /** Called when an option is chosen from the built-in list. */
  onSelect?: (option: DropdownOption) => void;
  /** Optional custom press handler (skips built-in options modal when set). */
  onPress?: () => void;
  disabled?: boolean;
  error?: string;
  /** Shows a required asterisk next to the label. */
  required?: boolean;
  containerStyle?: StyleProp<ViewStyle>;
  inputContainerStyle?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  dropdownIcon?: React.ReactNode;
};

type FieldWindowLayout = {
  x: number;
  y: number;
  width: number;
  height: number;
};

const CHEVRON_SIZE = sizes.inputIcon;
const CHECK_SIZE = scaleSize(18);

/**
 * Reusable dropdown field matching InputField chrome (height, border, typography).
 */
const DropdownField = ({
  label,
  placeholder,
  value,
  options = [],
  onSelect,
  onPress,
  disabled = false,
  error,
  required = false,
  containerStyle,
  inputContainerStyle,
  labelStyle,
  dropdownIcon,
}: DropdownFieldProps) => {
  const { colors } = useTheme();
  const fieldRef = useRef<View>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [fieldLayout, setFieldLayout] = useState<FieldWindowLayout | null>(
    null,
  );

  const selectedOption = useMemo(
    () => options.find((option) => option.value === value),
    [options, value],
  );

  const displayText = selectedOption?.label ?? "";
  const showPlaceholder = displayText.length === 0;
  const labelText = required && label ? `${label} *` : label;
  const usesBuiltInModal = onPress == null && options.length > 0;

  /**
   * Opens the options list anchored below the field, or delegates to onPress.
   */
  const handlePress = useCallback(() => {
    if (disabled) {
      return;
    }

    if (onPress) {
      onPress();
      return;
    }

    if (options.length === 0) {
      return;
    }

    fieldRef.current?.measureInWindow((x, y, width, height) => {
      setFieldLayout({ x, y, width, height });
      setIsOpen(true);
    });
  }, [disabled, onPress, options.length]);

  /**
   * Closes the options list without selecting.
   */
  const handleClose = useCallback(() => {
    setIsOpen(false);
    setFieldLayout(null);
  }, []);

  /**
   * Applies the chosen option and closes the list.
   */
  const handleSelect = useCallback(
    (option: DropdownOption) => {
      onSelect?.(option);
      setIsOpen(false);
      setFieldLayout(null);
    },
    [onSelect],
  );

  const borderColor = error
    ? colors.danger
    : isOpen
      ? colors.primary
      : colors.inputBorder;

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {labelText ? (
        <FieldLabel
          color={colors.textPrimary}
          style={[styles.label, labelStyle]}
          text={labelText}
        />
      ) : null}

      <View ref={fieldRef} collapsable={false}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityState={{ disabled, expanded: isOpen }}
          activeOpacity={0.7}
          disabled={disabled}
          onPress={handlePress}
          style={[
            styles.inputContainer,
            {
              backgroundColor: colors.inputBackground,
              borderColor,
            },
            disabled && styles.disabled,
            inputContainerStyle,
          ]}
        >
          <Text
            numberOfLines={1}
            style={[
              styles.valueText,
              {
                color: showPlaceholder ? colors.placeholder : colors.inputText,
              },
            ]}
          >
            {showPlaceholder ? placeholder ?? "" : displayText}
          </Text>

          <View style={styles.icon}>
            {dropdownIcon ?? (
              <ChevronDown
                color={colors.passwordIcon}
                size={CHEVRON_SIZE}
                strokeWidth={2}
              />
            )}
          </View>
        </TouchableOpacity>
      </View>

      {error ? <CaptionSmall color={colors.danger} text={error} /> : null}

      <Modal
        animationType="fade"
        onRequestClose={handleClose}
        transparent
        visible={isOpen && usesBuiltInModal && fieldLayout != null}
      >
        <View style={styles.modalRoot}>
          <TouchableOpacity
            accessibilityRole="button"
            activeOpacity={1}
            onPress={handleClose}
            style={styles.backdrop}
          />

          {fieldLayout ? (
            <View
              style={[
                styles.optionsCard,
                {
                  backgroundColor: colors.inputBackground,
                  borderColor: colors.inputBorder,
                  left: fieldLayout.x,
                  top: fieldLayout.y + fieldLayout.height,
                  width: fieldLayout.width,
                },
              ]}
            >
              {options.map((option) => {
                const isSelected = option.value === value;

                return (
                  <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityState={{ selected: isSelected }}
                    activeOpacity={0.7}
                    key={option.value}
                    onPress={() => handleSelect(option)}
                    style={styles.optionRow}
                  >
                    <Text
                      numberOfLines={1}
                      style={[styles.optionText, { color: colors.inputText }]}
                    >
                      {option.label}
                    </Text>

                    {isSelected ? (
                      <Check
                        color={colors.primary}
                        size={CHECK_SIZE}
                        strokeWidth={2.5}
                      />
                    ) : null}
                  </TouchableOpacity>
                );
              })}
            </View>
          ) : null}
        </View>
      </Modal>
    </View>
  );
};

export default memo(DropdownField);

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
  },
  disabled: {
    opacity: 0.6,
  },
  icon: {
    alignItems: "center",
    height: sizes.inputIcon,
    justifyContent: "center",
    marginLeft: spacing.sm,
    width: sizes.inputIcon,
  },
  inputContainer: {
    alignItems: "center",
    alignSelf: "stretch",
    borderRadius: radius.input,
    borderWidth: 1,
    flexDirection: "row",
    height: sizes.inputHeight,
    maxWidth: sizes.inputMaxWidth,
    paddingHorizontal: spacing.md,
    width: "100%",
  },
  label: {
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: 16,
  },
  modalRoot: {
    flex: 1,
  },
  optionRow: {
    alignItems: "center",
    flexDirection: "row",
    justifyContent: "space-between",
    minHeight: sizes.inputHeight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  optionText: {
    flex: 1,
    fontFamily: textStyles.input.fontFamily,
    fontSize: scaleSize(16),
    includeFontPadding: false,
    letterSpacing: 0.2,
    marginRight: spacing.sm,
  },
  optionsCard: {
    borderRadius: radius.input,
    borderWidth: 1,
    maxHeight: scaleSize(280),
    overflow: "hidden",
    position: "absolute",
  },
  valueText: {
    flex: 1,
    fontFamily: textStyles.input.fontFamily,
    fontSize: scaleSize(16),
    includeFontPadding: false,
    paddingVertical: 0,
    textAlignVertical: "center",
  },
  wrapper: {
    alignSelf: "stretch",
    gap: spacing.sm,
    maxWidth: sizes.inputMaxWidth,
    width: "100%",
  },
});
