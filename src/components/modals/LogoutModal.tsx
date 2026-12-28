import { LogOut } from "lucide-react-native";
import React, { memo, useEffect, useState } from "react";
import {
  Animated,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { Caption, HeadingM, PrimaryButton } from "@/components/common";
import { useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type LogoutModalProps = {
  visible: boolean;
  title: string;
  message: string;
  cancelLabel: string;
  confirmLabel: string;
  onCancel: () => void;
  onConfirm: () => void;
  loading?: boolean;
};

const CARD_RADIUS = scaleSize(24);
const CARD_PADDING = scaleSize(24);
const ICON_SIZE = scaleSize(48);

/**
 * Confirmation modal for logout with Cancel and Confirm actions.
 * Cancel uses the same PrimaryButton layout (height, radius, width) as Confirm.
 */
const LogoutModal = ({
  visible,
  title,
  message,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
  loading = false,
}: LogoutModalProps) => {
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

  return (
    <Modal
      animationType="none"
      onRequestClose={onCancel}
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
            accessibilityLabel={cancelLabel}
            accessibilityRole="button"
            activeOpacity={0.7}
            disabled={loading}
            onPress={onCancel}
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
          <View
            style={[
              styles.iconWrap,
              {
                backgroundColor: colors.primary + "40",
              },
            ]}
          >
            <LogOut color={colors.primary} size={scaleSize(24)} />
          </View>

          {title.trim() ? (
            <HeadingM
              color={colors.textPrimary}
              text={title}
              textAlign="center"
            />
          ) : null}
          {message ? (
            <Caption
              color={colors.muted}
              text={message}
              textAlign="center"
              style={styles.message}
            />
          ) : null}

          <View style={styles.actions}>
            <PrimaryButton
              buttonStyle={[
                styles.cancelButton,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.primary,
                },
              ]}
              disabled={loading}
              onPress={onCancel}
              textStyle={{ color: colors.primary }}
              title={cancelLabel}
            />

            <PrimaryButton
              disabled={loading}
              loading={loading}
              onPress={onConfirm}
              title={confirmLabel}
            />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

export default memo(LogoutModal);

const styles = StyleSheet.create({
  actions: {
    gap: scaleSize(12),
    width: "100%",
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
  },
  cancelButton: {
    borderWidth: 1,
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
  message: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(18),
  },
  overlay: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: scaleSize(24),
  },
});
