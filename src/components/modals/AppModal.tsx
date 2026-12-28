import React, { memo, useEffect, useState } from "react";
import {
  Animated,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { SuccessIcon } from "@/assets/svg";
import { Caption, HeadingL, HeadingM, PrimaryButton } from "@/components/common";
import type { AppModalVariant } from "@/redux/slices/modalSlice.types";
import { useTheme } from "@/theme";
import type { ThemeColors } from "@/theme/types";
import { scaleSize } from "@/utils/responsiveSize";

export type AppModalProps = {
  visible: boolean;
  title: string;
  message: string;
  variant: AppModalVariant;
  confirmLabel: string;
  onClose: () => void;
};

const CARD_RADIUS = scaleSize(24);
const CARD_PADDING = scaleSize(24);
const ICON_SIZE = scaleSize(48);
const SUCCESS_ICON_SIZE = scaleSize(72);

/**
 * Reusable animated modal for error, success, warning, and info messages.
 */
const AppModal = ({
  visible,
  title,
  message,
  variant,
  confirmLabel,
  onClose,
}: AppModalProps) => {
  const { colors } = useTheme();
  const [backdropOpacity] = useState(() => new Animated.Value(0));
  const [cardScale] = useState(() => new Animated.Value(0.92));
  const [cardOpacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!visible) {
      return undefined;
    }

    backdropOpacity.setValue(0);
    cardScale.setValue(0.92);
    cardOpacity.setValue(0);

    const animation = Animated.parallel([
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.spring(cardScale, {
        toValue: 1,
        damping: 16,
        stiffness: 180,
        mass: 0.8,
        useNativeDriver: true,
      }),
      Animated.timing(cardOpacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]);

    animation.start();

    return () => {
      animation.stop();
    };
  }, [backdropOpacity, cardOpacity, cardScale, visible]);

  const accentColor = getVariantColor(variant, colors);
  const messageColor = variant === "error" ? colors.danger : colors.muted;

  return (
    <Modal
      animationType="none"
      onRequestClose={onClose}
      transparent
      visible={visible}
    >
      <View style={styles.overlay}>
        <Animated.View
          style={[
            styles.backdrop,
            { backgroundColor: colors.modalBackdrop, opacity: backdropOpacity },
          ]}
        >
          <TouchableOpacity
            accessibilityLabel={confirmLabel}
            accessibilityRole="button"
            activeOpacity={0.7}
            onPress={onClose}
            style={StyleSheet.absoluteFill}
          />
        </Animated.View>

        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: colors.card,
              opacity: cardOpacity,
              shadowColor: colors.shadow,
              transform: [{ scale: cardScale }],
            },
          ]}
        >
          {variant === "success" ? (
            <View style={styles.successIconWrap}>
              <SuccessIcon
                height={SUCCESS_ICON_SIZE}
                width={SUCCESS_ICON_SIZE}
              />
            </View>
          ) : (
            <View
              style={[styles.iconWrap, { backgroundColor: `${accentColor}1A` }]}
            >
              <HeadingL
                color={accentColor}
                text={getVariantIcon(variant)}
                textAlign="center"
              />
            </View>
          )}

          {title.trim() ? (
            <HeadingM color={colors.textPrimary} text={title} textAlign="center" />
          ) : null}
          {message ? (
            <Caption color={messageColor} text={message} textAlign="center" />
          ) : null}

          <PrimaryButton onPress={onClose} title={confirmLabel} />
        </Animated.View>
      </View>
    </Modal>
  );
};

/**
 * Returns the accent color for a modal variant using the active theme palette.
 */
const getVariantColor = (
  variant: AppModalVariant,
  colors: ThemeColors,
): string => {
  switch (variant) {
    case "success":
      return colors.success;
    case "warning":
      return colors.warning;
    case "info":
      return colors.secondary;
    case "error":
    default:
      return colors.danger;
  }
};

/**
 * Returns a simple icon character for non-success modal variants.
 */
const getVariantIcon = (
  variant: Exclude<AppModalVariant, "success">,
): string => {
  switch (variant) {
    case "warning":
      return "!";
    case "info":
      return "i";
    case "error":
    default:
      return "!";
  }
};

export default memo(AppModal);

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFill,
  },
  card: {
    borderRadius: CARD_RADIUS,
    elevation: 8,
    gap: scaleSize(16),
    maxWidth: scaleSize(336),
    padding: CARD_PADDING,
    shadowOffset: { width: 0, height: scaleSize(8) },
    shadowOpacity: 0.12,
    shadowRadius: scaleSize(20),
    width: "100%",
  },
  iconWrap: {
    alignItems: "center",
    alignSelf: "center",
    borderRadius: ICON_SIZE / 2,
    height: ICON_SIZE,
    justifyContent: "center",
    width: ICON_SIZE,
  },
  overlay: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: scaleSize(24),
  },
  successIconWrap: {
    alignItems: "center",
    alignSelf: "center",
  },
});
