import React from "react";
import {
  type StyleProp,
  Text,
  type TextStyle,
  TouchableOpacity,
  View,
  type ViewStyle,
} from "react-native";

import { LabelMedium, TextLink } from "@/components/common";
import { useTheme } from "@/theme";

type TermsAgreementRowProps = {
  agreed: boolean;
  disabled: boolean;
  termsErrorKey: boolean;
  termsErrorMessage?: string;
  accessibilityLabel: string;
  prefixText: string;
  termsLinkText: string;
  andText: string;
  privacyLinkText: string;
  onTermsPress?: () => void;
  onPrivacyPress?: () => void;
  onToggle: () => void;
  rowStyle: StyleProp<ViewStyle>;
  checkboxStyle: StyleProp<ViewStyle>;
  checkmarkStyle: StyleProp<TextStyle>;
  checkmarkHiddenStyle: StyleProp<TextStyle>;
  agreementTextStyle: StyleProp<TextStyle>;
  termsLinkStyle: StyleProp<TextStyle>;
};

/**
 * Checkbox row with inline terms and privacy policy links on the register screen.
 * Links sit outside the checkbox touch target so navigation is not swallowed.
 */
export const TermsAgreementRow = ({
  agreed,
  disabled,
  termsErrorKey,
  termsErrorMessage,
  accessibilityLabel,
  prefixText,
  termsLinkText,
  andText,
  privacyLinkText,
  onTermsPress,
  onPrivacyPress,
  onToggle,
  rowStyle,
  checkboxStyle,
  checkmarkStyle,
  checkmarkHiddenStyle,
  agreementTextStyle,
  termsLinkStyle,
}: TermsAgreementRowProps) => {
  const { colors } = useTheme();

  /**
   * Opens Terms & Conditions without toggling the checkbox.
   */
  const handleTermsPress = () => {
    onTermsPress?.();
  };

  /**
   * Opens Privacy Policy without toggling the checkbox.
   */
  const handlePrivacyPress = () => {
    onPrivacyPress?.();
  };

  return (
    <View style={rowStyle}>
      <TouchableOpacity
        accessibilityHint={termsErrorMessage}
        accessibilityLabel={accessibilityLabel}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: agreed }}
        activeOpacity={0.7}
        disabled={disabled}
        onPress={onToggle}
      >
        <View
          style={[
            checkboxStyle,
            {
              borderColor: termsErrorKey ? colors.danger : colors.white,
            },
            agreed && {
              backgroundColor: colors.primary,
              borderColor: colors.primary,
            },
          ]}
        >
          <Text
            style={[
              checkmarkStyle,
              { color: colors.white },
              !agreed && checkmarkHiddenStyle,
            ]}
          >
            ✓
          </Text>
        </View>
      </TouchableOpacity>

      <LabelMedium color={colors.textSecondary} style={agreementTextStyle}>
        {prefixText}
        <TextLink
          onPress={handleTermsPress}
          style={[termsLinkStyle, { color: colors.textSecondary }]}
        >
          {termsLinkText}
        </TextLink>
        {andText}
        <TextLink
          onPress={handlePrivacyPress}
          style={[termsLinkStyle, { color: colors.textSecondary }]}
        >
          {privacyLinkText}
        </TextLink>
      </LabelMedium>
    </View>
  );
};
