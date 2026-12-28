import React from "react";
import { type StyleProp, View, type ViewStyle } from "react-native";

type AuthFormSectionProps = {
  /** When true, blocks interaction while a mutation or submit handler is in flight. */
  disabled: boolean;
  style: StyleProp<ViewStyle>;
  children: React.ReactNode;
};

/**
 * Form wrapper that disables pointer events while auth actions are busy.
 */
export const AuthFormSection = ({
  disabled,
  style,
  children,
}: AuthFormSectionProps) => (
  <View pointerEvents={disabled ? "none" : "auto"} style={style}>
    {children}
  </View>
);
