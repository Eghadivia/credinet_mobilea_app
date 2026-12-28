import React from "react";
import { Text, type TextProps } from "react-native";

type TextLinkProps = Omit<TextProps, "accessibilityRole">;

/**
 * Reusable text link that works both standalone and inside another Text node.
 */
const TextLink = ({ children, ...props }: TextLinkProps) => (
  <Text accessibilityRole="link" {...props}>
    {children}
  </Text>
);

export default TextLink;
