import React, {
  Children,
  createContext,
  memo,
  type PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  Animated,
  type DimensionValue,
  type FlexAlignType,
  type FlexStyle,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";

import { useTheme } from "@/theme";

type SkeletonContextValue = {
  backgroundColor: string;
};

const SkeletonContext = createContext<SkeletonContextValue>({
  backgroundColor: "",
});

export type SkeletonPlaceholderProps = PropsWithChildren<{
  backgroundColor?: string;
  highlightColor?: string;
  angle?: number;
  enabled?: boolean;
}>;

export type SkeletonPlaceholderItemProps = PropsWithChildren<{
  width?: DimensionValue;
  height?: number;
  borderRadius?: number;
  marginTop?: number;
  marginBottom?: number;
  marginLeft?: DimensionValue;
  marginRight?: number;
  alignItems?: FlexAlignType;
  justifyContent?: FlexStyle["justifyContent"];
  flexDirection?: FlexStyle["flexDirection"];
  style?: StyleProp<ViewStyle>;
}>;

type SkeletonBoneProps = {
  style: StyleProp<ViewStyle>;
  backgroundColor: string;
};

/**
 * Pulsing bone used as a leaf skeleton block (no native gradient).
 */
const SkeletonBone = memo(({ style, backgroundColor }: SkeletonBoneProps) => {
  const [opacity] = useState(() => new Animated.Value(0.45));

  useEffect(() => {
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.9,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.45,
          duration: 700,
          useNativeDriver: true,
        }),
      ]),
    );

    animation.start();

    return () => {
      animation.stop();
    };
  }, [opacity]);

  return (
    <Animated.View style={[styles.bone, { backgroundColor, opacity }, style]} />
  );
});

SkeletonBone.displayName = "SkeletonBone";

/**
 * Layout or leaf item compatible with `SkeletonPlaceholder.Item`.
 */
const SkeletonPlaceholderItem = ({
  children,
  width,
  height,
  borderRadius,
  marginTop,
  marginBottom,
  marginLeft,
  marginRight,
  alignItems,
  justifyContent,
  flexDirection,
  style,
}: SkeletonPlaceholderItemProps) => {
  const { backgroundColor } = useContext(SkeletonContext);
  const hasChildren = Children.count(children) > 0;

  const layoutStyle = useMemo(
    (): ViewStyle => ({
      alignItems,
      borderRadius,
      flexDirection,
      height,
      justifyContent,
      marginBottom,
      marginLeft,
      marginRight,
      marginTop,
      width,
    }),
    [
      alignItems,
      borderRadius,
      flexDirection,
      height,
      justifyContent,
      marginBottom,
      marginLeft,
      marginRight,
      marginTop,
      width,
    ],
  );

  if (hasChildren) {
    return <View style={[layoutStyle, style]}>{children}</View>;
  }

  return (
    <SkeletonBone
      backgroundColor={backgroundColor}
      style={[layoutStyle, style]}
    />
  );
};

/**
 * Theme-aware skeleton root — drop-in for `react-native-skeleton-placeholder`
 * without `react-native-linear-gradient` / BVLinearGradient.
 */
const SkeletonPlaceholder = ({
  children,
  backgroundColor,
  enabled = true,
}: SkeletonPlaceholderProps) => {
  const { colors } = useTheme();
  const resolvedBackground = backgroundColor ?? colors.cardBorder;

  if (!enabled) {
    return null;
  }

  return (
    <SkeletonContext.Provider value={{ backgroundColor: resolvedBackground }}>
      {children}
    </SkeletonContext.Provider>
  );
};

SkeletonPlaceholder.Item = SkeletonPlaceholderItem;

export default SkeletonPlaceholder;

const styles = StyleSheet.create({
  bone: {
    overflow: "hidden",
  },
});
