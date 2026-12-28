import { Fingerprint, ScanFace } from "lucide-react-native";
import React, { memo, useEffect, useState } from "react";
import {
  Animated,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { Caption, HeadingM, PrimaryButton } from "@/components/common";
import { type BiometryType, BiometryTypes } from "@/services";
import { useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type BiometricEnrollModalProps = {
  visible: boolean;
  biometryType?: BiometryType;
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
const ICON_SIZE = scaleSize(52);

/**
 * Post-login opt-in modal prompting the user to enable biometric login.
 */
const BiometricEnrollModal = ({
  visible,
  biometryType,
  title,
  message,
  cancelLabel,
  confirmLabel,
  onCancel,
  onConfirm,
  loading = false,
}: BiometricEnrollModalProps) => {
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

  const BiometricIcon =
    biometryType === BiometryTypes.FaceID ||
    biometryType === BiometryTypes.OpticID
      ? ScanFace
      : Fingerprint;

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
              { backgroundColor: `${colors.secondary}26` },
            ]}
          >
            <BiometricIcon color={colors.secondary} size={scaleSize(26)} />
          </View>

          <HeadingM
            color={colors.textPrimary}
            text={title}
            textAlign="center"
          />

          <Caption
            color={colors.muted}
            style={styles.message}
            text={message}
            textAlign="center"
          />

          <View style={styles.actions}>
            <PrimaryButton
              disabled={loading}
              loading={loading}
              onPress={onConfirm}
              title={confirmLabel}
            />

            <PrimaryButton
              buttonStyle={[
                styles.cancelButton,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.borderLight,
                },
              ]}
              disabled={loading}
              onPress={onCancel}
              textStyle={{ color: colors.textSecondary }}
              title={cancelLabel}
            />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

export default memo(BiometricEnrollModal);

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
    fontSize: scaleSize(15),
    letterSpacing: 0.2,
    lineHeight: scaleSize(20),
  },
  overlay: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: scaleSize(24),
  },
});
