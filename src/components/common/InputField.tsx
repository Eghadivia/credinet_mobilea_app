import React, { memo } from "react";
import {
  type StyleProp,
  StyleSheet,
  TextInput,
  type TextInputProps,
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
import { scaleSize } from "@/utils";

import { CaptionSmall, FieldLabel } from "./Text";

export type InputFieldProps = TextInputProps & {
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  onRightIconPress?: () => void;
  containerStyle?: StyleProp<ViewStyle>;
  inputContainerStyle?: StyleProp<ViewStyle>;
  leftIconContainerStyle?: StyleProp<ViewStyle>;
  inputStyle?: StyleProp<TextStyle>;
  label?: string;
  error?: string;
  labelStyle?: StyleProp<TextStyle>;
};

/**
 * Reusable text input with optional label, icons, and error message.
 * Placeholder color defaults to theme `colors.placeholder`.
 */
const InputField = ({
  leftIcon,
  rightIcon,
  onRightIconPress,
  containerStyle,
  inputContainerStyle,
  leftIconContainerStyle,
  inputStyle,
  label,
  error,
  labelStyle,
  secureTextEntry,
  editable = true,
  multiline,
  maxLength,
  style,
  placeholderTextColor,
  ...textInputProps
}: InputFieldProps) => {
  const { colors } = useTheme();

  /**
   * Render the right icon.
   */
  const renderRightIcon = () => {
    if (!rightIcon) {
      return null;
    }

    if (onRightIconPress) {
      return (
        <TouchableOpacity
          accessibilityRole="button"
          activeOpacity={0.7}
          hitSlop={8}
          onPress={onRightIconPress}
          style={styles.iconPressable}
        >
          {rightIcon}
        </TouchableOpacity>
      );
    }

    return <View style={styles.rightIcon}>{rightIcon}</View>;
  };

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? (
        <FieldLabel
          color={colors.textPrimary}
          style={[styles.label, labelStyle]}
          text={label}
        />
      ) : null}

      <View
        style={[
          styles.inputContainer,
          multiline && styles.multilineContainer,
          {
            backgroundColor: colors.inputBackground,
            borderColor: error ? colors.danger : colors.inputBorder,
          },
          !editable && styles.readOnly,
          inputContainerStyle,
        ]}
      >
        {leftIcon ? (
          <View style={[styles.icon, leftIconContainerStyle]}>{leftIcon}</View>
        ) : null}

        <TextInput
          editable={editable}
          maxLength={maxLength}
          multiline={multiline}
          placeholderTextColor={
            placeholderTextColor ?? colors.settingsPlaceholder
          }
          secureTextEntry={secureTextEntry}
          style={[
            styles.input,
            multiline && styles.multilineInput,
            { color: colors.inputText },
            inputStyle,
            style,
          ]}
          {...textInputProps}
        />

        {renderRightIcon()}
      </View>

      {error ? <CaptionSmall color={colors.danger} text={error} /> : null}
    </View>
  );
};

export default memo(InputField);

const styles = StyleSheet.create({
  icon: {
    alignItems: "center",
    height: sizes.inputIcon,
    justifyContent: "center",
    marginRight: spacing.sm,
    width: sizes.inputIcon,
  },
  iconPressable: {
    alignItems: "center",
    height: sizes.inputIcon,
    justifyContent: "center",
    marginLeft: spacing.sm,
    width: sizes.inputIcon,
  },
  input: {
    flex: 1,
    fontFamily: fontFamily.regular,
    fontSize: textStyles.input.fontSize,
    height: "100%",
    includeFontPadding: false,
    paddingVertical: 0,
    textAlignVertical: "center",
  },
  inputContainer: {
    alignItems: "center",
    alignSelf: "stretch",
    borderRadius: radius.input,
    borderWidth: 1,
    flexDirection: "row",
    height: sizes.inputHeight,
    paddingHorizontal: spacing.md,
    width: "100%",
  },
  label: {
    fontFamily: fontFamily.regular,
    fontSize: scaleSize(14),
    letterSpacing: 0.2,
    lineHeight: 16,
  },
  multilineContainer: {
    alignItems: "flex-start",
    height: undefined,
    minHeight: sizes.inputHeight * 1.7,
    paddingVertical: spacing.md,
  },
  multilineInput: {
    minHeight: sizes.inputHeight * 1.3,
    textAlignVertical: "top",
  },
  readOnly: {
    opacity: 0.6,
  },
  rightIcon: {
    alignItems: "center",
    height: sizes.inputIcon,
    justifyContent: "center",
    marginLeft: spacing.sm,
    width: sizes.inputIcon,
  },
  wrapper: {
    gap: spacing.sm,
  },
});
