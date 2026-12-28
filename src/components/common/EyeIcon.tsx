/* eslint-disable import/no-named-as-default */
import React, { memo } from "react";
import Svg, { Circle, Path } from "react-native-svg";

type EyeIconProps = {
  color: string;
  size?: number;
  visible?: boolean;
};

/**
 * Password visibility toggle icon.
 */
const EyeIcon = ({ color, size = 22, visible = false }: EyeIconProps) => (
  <Svg fill="none" height={size} viewBox="0 0 24 24" width={size}>
    <Path
      d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.8}
    />
    <Circle cx={12} cy={12} r={3} stroke={color} strokeWidth={1.8} />
    {!visible ? (
      <Path
        d="m4 4 16 16"
        stroke={color}
        strokeLinecap="round"
        strokeWidth={1.8}
      />
    ) : null}
  </Svg>
);

export default memo(EyeIcon);
