import { Phone } from "lucide-react-native";
import React from "react";
import { View } from "react-native";

import { InputField } from "@/components/common";
import { useTranslation } from "@/localization";
import { useTheme } from "@/theme";
import { scaleSize } from "@/utils";

import styles from "../Styles";

export type PhoneNumberFieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
};

/**
 * Education service phone number input.
 */
const PhoneNumberField = ({
  label,
  value,
  onChangeText,
}: PhoneNumberFieldProps) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  /**
   * Handle phoner number
   */
  const handleChange = (inputValue: string) => {
    const numericValue = inputValue.replace(/[^0-9]/g, "");

    onChangeText(numericValue);
  };

  return (
    <View style={styles.phoneNumberSection}>
      <InputField
        containerStyle={styles.field}
        inputContainerStyle={styles.fieldInput}
        keyboardType="phone-pad"
        label={label}
        maxLength={15}
        onChangeText={handleChange}
        value={value}
        placeholder={t("enterPhoneNumberPlaceholder")}
        leftIcon={
          <Phone color={colors.primary} size={scaleSize(18)} strokeWidth={2} />
        }
      />
    </View>
  );
};

export default PhoneNumberField;
