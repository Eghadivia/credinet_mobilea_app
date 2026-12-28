import React from "react";
import { View } from "react-native";

import { InputField } from "@/components/common";

import styles from "../Styles";

export type QuantityFieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  error?: string;
};

/**
 * Education service quantity input.
 */
const QuantityField = ({
  label,
  value,
  onChangeText,
  error,
}: QuantityFieldProps) => {
  return (
    <View style={styles.quantitySection}>
      <InputField
        containerStyle={styles.field}
        inputContainerStyle={styles.fieldInput}
        keyboardType="number-pad"
        label={label}
        maxLength={3}
        onChangeText={onChangeText}
        value={value}
        error={error}
      />
    </View>
  );
};

export default QuantityField;
