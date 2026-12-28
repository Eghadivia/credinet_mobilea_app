import React from "react";

import { LockIcon } from "@/assets/svg";
import { PasswordVisibility } from "@/components/common";
import InputField, {
  type InputFieldProps,
} from "@/components/common/InputField";
import { sizes, useTheme } from "@/theme";

type PasswordInputFieldProps = Omit<
  InputFieldProps,
  "rightIcon" | "onRightIconPress" | "secureTextEntry"
> & {
  iconColor?: string;
  iconSize?: number;
};

/** Default lock icon for password fields (left side). */
const defaultLockIcon = (
  <LockIcon height={sizes.inputIcon} width={sizes.inputIcon} />
);

/**
 * Password InputField with internal visibility toggle via PasswordVisibility.
 * Eye icon color defaults to theme `colors.passwordIcon`.
 */
export const PasswordInputField = ({
  iconColor,
  iconSize = sizes.inputIcon,
  leftIcon = defaultLockIcon,
  ...inputProps
}: PasswordInputFieldProps) => {
  const { colors } = useTheme();

  return (
    <PasswordVisibility
      iconColor={iconColor ?? colors.passwordIcon}
      iconSize={iconSize}
    >
      {({ secureTextEntry, toggleVisibility, toggleIcon }) => (
        <InputField
          {...inputProps}
          leftIcon={leftIcon}
          onRightIconPress={toggleVisibility}
          rightIcon={toggleIcon}
          secureTextEntry={secureTextEntry}
        />
      )}
    </PasswordVisibility>
  );
};
