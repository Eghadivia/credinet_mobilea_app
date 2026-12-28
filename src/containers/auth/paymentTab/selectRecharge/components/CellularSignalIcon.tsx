import React, { memo } from "react";
import { Rect, Svg } from "react-native-svg";

export type CellularSignalIconProps = {
  width?: number;
  height?: number;
  color?: string;
};

/**
 * Cellular reception signal bars icon matching Image 1 UI.
 */
const CellularSignalIcon = ({
  width = 14,
  height = 14,
  color = "#FE505B",
}: CellularSignalIconProps) => {
  return (
    <Svg fill="none" height={height} viewBox="0 0 24 24" width={width}>
      <Rect fill={color} height="6" rx="0.8" width="3.5" x="2" y="16" />
      <Rect fill={color} height="11" rx="0.8" width="3.5" x="8" y="11" />
      <Rect fill={color} height="16" rx="0.8" width="3.5" x="14" y="6" />
      <Rect fill={color} height="21" rx="0.8" width="3.5" x="20" y="1" />
    </Svg>
  );
};

export default memo(CellularSignalIcon);

