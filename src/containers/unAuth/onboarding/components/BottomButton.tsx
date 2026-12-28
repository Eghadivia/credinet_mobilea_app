import { MoveRight } from "lucide-react-native";
import React from "react";
import { StyleSheet, View } from "react-native";

import { PrimaryButton } from "@/components/common";
import { useTheme } from "@/theme";

type BottomButtonProps = {
  label: string;
  onPress: () => void;
};

/**
 * Onboarding primary CTA — Continue / Get Started with trailing arrow.
 */
const BottomButton = ({ label, onPress }: BottomButtonProps) => {
  const { colors } = useTheme();

  return (
    <View style={styles.wrap}>
      <PrimaryButton
        buttonStyle={styles.button}
        onPress={onPress}
        rightIcon={<MoveRight color={colors.white} />}
        title={label}
      />
    </View>
  );
};

export default BottomButton;

const styles = StyleSheet.create({
  button: {
    alignSelf: "center",
    maxWidth: "92%",
  },
  wrap: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
});
