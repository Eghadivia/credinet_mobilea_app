/* eslint-disable indent */
import React, { memo, useEffect } from "react";
import { StyleSheet, type TextInputProps, View } from "react-native";
import {
  CodeField,
  Cursor,
  useBlurOnFulfill,
  useClearByFocusCell,
} from "react-native-confirmation-code-field";

import { OTP_CELL_COUNT } from "@/redux/types/otpVerification.types";
import { radius, sizes, spacing, useTheme } from "@/theme";
import { isAndroid } from "@/utils/platform";
import { scaleSize } from "@/utils/responsiveSize";

import { BodyText, CaptionSmall, HeadingM } from "./Text";

const OTP_CELL_HEIGHT = sizes.inputHeight;
const OTP_CELL_RADIUS = radius.md;
const OTP_CELL_GAP = spacing.sm;
const LABEL_GAP = spacing.sm;

const autoComplete: TextInputProps["autoComplete"] = isAndroid
  ? "sms-otp"
  : "one-time-code";

export type OtpInputFieldProps = {
  value: string;
  onChangeText: (text: string) => void;
  label?: string;
  error?: string;
  cellCount?: number;
  testID?: string;
  editable?: boolean;
  /** When true, focuses the first OTP cell after mount. */
  focusOnMount?: boolean;
};

/**
 * Reusable OTP code input with themed cells, label, and inline validation error.
 */
const OtpInputField = ({
  value,
  onChangeText,
  label,
  error,
  cellCount = OTP_CELL_COUNT,
  testID,
  editable = true,
  focusOnMount = false,
}: OtpInputFieldProps) => {
  const { colors } = useTheme();
  const hasError = Boolean(error);

  const ref = useBlurOnFulfill({ value, cellCount });
  const [codeFieldProps, getCellOnLayoutHandler] = useClearByFocusCell({
    value,
    setValue: onChangeText,
  });

  /**
   * Focuses the hidden OTP TextInput so the first cell is active on open.
   */
  useEffect(() => {
    if (!focusOnMount || !editable) {
      return undefined;
    }

    const timer = setTimeout(() => {
      ref.current?.focus();
    }, 100);

    return () => clearTimeout(timer);
  }, [editable, focusOnMount, ref]);

  return (
    <View style={styles.wrapper}>
      {label ? <BodyText color={colors.textPrimary} text={label} /> : null}

      <CodeField
        {...codeFieldProps}
        autoComplete={autoComplete}
        cellCount={cellCount}
        editable={editable}
        keyboardType="number-pad"
        onChangeText={onChangeText}
        ref={ref}
        renderCell={({ index, isFocused, symbol }) => (
          <View
            key={index}
            onLayout={getCellOnLayoutHandler(index)}
            style={[
              styles.cell,
              {
                backgroundColor: colors.inputBackground,
                borderColor: hasError
                  ? colors.danger
                  : isFocused
                  ? colors.primary
                  : colors.cardBorder,
              },
              isFocused && styles.cellFocused,
            ]}
          >
            <HeadingM
              color={colors.inputText}
              style={styles.cellText}
              textAlign="center"
            >
              {symbol || (isFocused ? <Cursor /> : null)}
            </HeadingM>
          </View>
        )}
        rootStyle={styles.codeFieldRoot}
        testID={testID}
        textContentType="oneTimeCode"
        value={value}
      />

      {error ? <CaptionSmall color={colors.danger} text={error} /> : null}
    </View>
  );
};

export default memo(OtpInputField);

const styles = StyleSheet.create({
  cell: {
    alignItems: "center",
    borderRadius: OTP_CELL_RADIUS,
    borderWidth: 1.5,
    flex: 1,
    height: OTP_CELL_HEIGHT,
    justifyContent: "center",
    maxWidth: scaleSize(52),
    minWidth: scaleSize(44),
  },
  cellFocused: {
    borderWidth: 2,
  },
  cellText: {
    textAlignVertical: "center",
  },
  codeFieldRoot: {
    alignSelf: "stretch",
    gap: OTP_CELL_GAP,
    justifyContent: "space-between",
    width: "100%",
  },
  wrapper: {
    alignSelf: "stretch",
    gap: LABEL_GAP,
    width: "100%",
  },
});
