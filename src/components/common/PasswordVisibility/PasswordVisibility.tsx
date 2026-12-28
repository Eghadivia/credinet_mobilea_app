import React, { memo, type ReactNode, useCallback, useState } from "react";
import { type StyleProp, View, type ViewStyle } from "react-native";

import EyeIcon from "@/components/common/EyeIcon";
import { sizes, useTheme } from "@/theme";

export type PasswordVisibilityRenderState = {
  /** Whether the password text is currently visible. */
  isPasswordVisible: boolean;
  /** Value to pass to `secureTextEntry` on the input. */
  secureTextEntry: boolean;
  /** Toggles password visibility. */
  toggleVisibility: () => void;
  /** Eye / custom icon node (not pressable — pair with InputField `onRightIconPress`). */
  toggleIcon: ReactNode;
};

export type PasswordVisibilityProps = {
  /** Render prop that receives visibility state and toggle helpers. */
  children: (state: PasswordVisibilityRenderState) => ReactNode;
  /** Icon shown when the password is visible (tap to hide). */
  showIcon?: ReactNode;
  /** Icon shown when the password is hidden (tap to show). */
  hideIcon?: ReactNode;
  /** Default EyeIcon size when custom icons are not provided. */
  iconSize?: number;
  /** Default EyeIcon color when custom icons are not provided. */
  iconColor?: string;
  /** Optional wrapper style around the render output. */
  containerStyle?: StyleProp<ViewStyle>;
  /** Called after visibility changes. */
  onVisibilityChange?: (isVisible: boolean) => void;
  /** Initial visibility. Defaults to `false` (hidden). */
  initialVisible?: boolean;
};

/**
 * Encapsulates password show/hide state, toggle, and default eye icons.
 */
const PasswordVisibility = ({
  children,
  showIcon,
  hideIcon,
  iconSize = sizes.iconMd,
  iconColor,
  containerStyle,
  onVisibilityChange,
  initialVisible = false,
}: PasswordVisibilityProps) => {
  const { colors } = useTheme();
  const [isPasswordVisible, setIsPasswordVisible] = useState(initialVisible);

  /**
   * Flips visibility and notifies optional listeners.
   */
  const toggleVisibility = useCallback(() => {
    const next = !isPasswordVisible;
    setIsPasswordVisible(next);
    onVisibilityChange?.(next);
  }, [isPasswordVisible, onVisibilityChange]);

  const resolvedIconColor = iconColor ?? colors.passwordIcon;

  let toggleIcon: ReactNode;
  if (isPasswordVisible) {
    toggleIcon = showIcon ?? (
      <EyeIcon color={resolvedIconColor} size={iconSize} visible />
    );
  } else {
    toggleIcon = hideIcon ?? (
      <EyeIcon color={resolvedIconColor} size={iconSize} visible={false} />
    );
  }

  const content = children({
    isPasswordVisible,
    secureTextEntry: !isPasswordVisible,
    toggleVisibility,
    toggleIcon,
  });

  if (containerStyle) {
    return <View style={containerStyle}>{content}</View>;
  }

  return <>{content}</>;
};

export default memo(PasswordVisibility);
