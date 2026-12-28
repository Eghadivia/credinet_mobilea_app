/* eslint-disable indent */
import { useNavigation } from "@react-navigation/native";
import React, { memo } from "react";
import {
  type StyleProp,
  StyleSheet,
  type TextStyle,
  TouchableOpacity,
  View,
  type ViewStyle,
} from "react-native";

import { BackButtonIcon } from "@/assets/svg";
import { useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

import { HeadingM, LabelMedium } from "./Text";

export type HeaderBarTitleAlignment = "left" | "center" | "right";

export type HeaderBarProps = {
  title?: string;
  showBackButton?: boolean;
  titleAlignment?: HeaderBarTitleAlignment;
  leftComponent?: React.ReactNode;
  rightIcon?: React.ReactNode;
  rightTitle?: string;
  rightComponent?: React.ReactNode;
  onBackPress?: () => void;
  onRightPress?: () => void;
  rightAccessibilityLabel?: string;
  containerStyle?: StyleProp<ViewStyle>;
  titleStyle?: StyleProp<TextStyle>;
  testID?: string;
};

const SIDE_SLOT = scaleSize(44);
const BACK_ICON_SIZE = scaleSize(48);

/**
 * Reusable screen header with optional back button, title, and right action.
 * Centered titles stay optically centered (absolute overlay).
 */
const HeaderBar = ({
  title = "",
  showBackButton = true,
  titleAlignment = "center",
  leftComponent,
  rightIcon,
  rightTitle,
  rightComponent,
  onBackPress,
  onRightPress,
  rightAccessibilityLabel,
  containerStyle,
  titleStyle,
  testID,
}: HeaderBarProps) => {
  const { colors } = useTheme();
  const navigation = useNavigation();

  const trimmedTitle = title.trim();
  const hasTitle = trimmedTitle.length > 0;
  const hasLeftAction = Boolean(showBackButton || leftComponent);
  const hasRightAction = Boolean(rightIcon || rightTitle || rightComponent);
  const isCentered = titleAlignment === "center";
  // Reserve equal side slots when centered so the title stays optically balanced.
  const reserveLeftSlot = hasLeftAction || isCentered;
  const reserveRightSlot = hasRightAction || isCentered;

  /**
   * Handles back: custom handler first, otherwise navigation.goBack().
   */
  const handleBackPress = () => {
    if (onBackPress) {
      onBackPress();
      return;
    }

    if (navigation.canGoBack()) {
      navigation.goBack();
    }
  };

  const titleAlign =
    titleAlignment === "left"
      ? "left"
      : titleAlignment === "right"
      ? "right"
      : "center";

  const titleNode = hasTitle ? (
    <View
      pointerEvents="none"
      style={isCentered ? styles.titleOverlay : styles.titleFlex}
    >
      <HeadingM
        numberOfLines={1}
        style={titleStyle}
        text={trimmedTitle}
        textAlign={titleAlign}
      />
    </View>
  ) : null;

  return (
    <View style={[styles.container, containerStyle]} testID={testID}>
      <View
        style={[
          styles.sideSlot,
          leftComponent ? styles.sideSlotLeftFlexible : null,
          !reserveLeftSlot && styles.sideSlotCollapsed,
        ]}
      >
        {leftComponent ? (
          leftComponent
        ) : showBackButton ? (
          <TouchableOpacity
            accessibilityLabel="Go back"
            accessibilityRole="button"
            activeOpacity={0.7}
            hitSlop={8}
            onPress={handleBackPress}
            style={styles.sideButton}
          >
            <BackButtonIcon height={BACK_ICON_SIZE} width={BACK_ICON_SIZE} />
          </TouchableOpacity>
        ) : null}
      </View>

      {isCentered ? titleNode : null}

      {!isCentered ? titleNode : <View style={styles.titleSpacer} />}

      <View
        style={[
          styles.sideSlot,
          styles.sideSlotRight,
          rightComponent ? styles.sideSlotRightFlexible : null,
          !reserveRightSlot && styles.sideSlotCollapsed,
        ]}
      >
        {rightComponent ? (
          rightComponent
        ) : hasRightAction ? (
          <TouchableOpacity
            accessibilityLabel={rightAccessibilityLabel}
            accessibilityRole="button"
            activeOpacity={0.7}
            disabled={!onRightPress}
            hitSlop={8}
            onPress={onRightPress}
            style={styles.sideButton}
          >
            {rightIcon ?? (
              <LabelMedium color={colors.primary} text={rightTitle} />
            )}
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
};

export default memo(HeaderBar);

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flexDirection: "row",
    minHeight: SIDE_SLOT,
    paddingHorizontal: scaleSize(8),
    paddingVertical: scaleSize(4),
    width: "100%",
  },
  sideButton: {
    alignItems: "center",
    height: SIDE_SLOT,
    justifyContent: "center",
    overflow: "hidden",
    width: SIDE_SLOT,
  },
  sideSlot: {
    alignItems: "flex-start",
    justifyContent: "center",
    overflow: "hidden",
    width: SIDE_SLOT,
    zIndex: 1,
  },
  sideSlotCollapsed: {
    width: 0,
  },
  sideSlotLeftFlexible: {
    alignItems: "flex-start",
    minWidth: SIDE_SLOT,
    overflow: "visible",
    width: "auto",
  },
  sideSlotRight: {
    alignItems: "flex-end",
  },
  sideSlotRightFlexible: {
    alignItems: "flex-end",
    minWidth: SIDE_SLOT,
    overflow: "visible",
    width: "auto",
  },
  titleFlex: {
    flex: 1,
    paddingHorizontal: scaleSize(4),
  },
  titleOverlay: {
    left: 0,
    paddingHorizontal: SIDE_SLOT,
    position: "absolute",
    right: 0,
  },
  titleSpacer: {
    flex: 1,
  },
});
