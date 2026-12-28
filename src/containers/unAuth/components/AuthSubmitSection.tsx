import { MoveRight } from "lucide-react-native";
import React from "react";
import { StyleSheet } from "react-native";

import { PrimaryButton } from "@/components/common";
import { useTheme } from "@/theme";

type AuthSubmitSectionProps = {
  disabled: boolean;
  loading: boolean;
  onPress: () => void;
  title: string;
};

/**
 * Primary submit button row for auth screens (title + Lucide arrow-right).
 * Server errors use the global modal.
 */
export const AuthSubmitSection = ({
  disabled,
  loading,
  onPress,
  title,
}: AuthSubmitSectionProps) => {
  const { colors } = useTheme();

  return (
    <PrimaryButton
      disabled={disabled}
      loading={loading}
      onPress={onPress}
      rightIcon={<MoveRight color={colors.white} />}
      title={title}
      buttonStyle={styles.buttonStyle}
    />
  );
};

const styles = StyleSheet.create({
  buttonStyle: {
    maxWidth: "100%",
  },
});
