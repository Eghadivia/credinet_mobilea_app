import { Camera, ImagePlus, Images } from "lucide-react-native";
import React, { memo, useEffect, useState } from "react";
import {
  Animated,
  Modal,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";

import { HeadingM, MediumText, PrimaryButton } from "@/components/common";
import { useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

export type UploadProfileImageModalProps = {
  visible: boolean;
  title: string;
  description?: string | undefined;
  galleryLabel: string;
  cameraLabel: string;
  cancelLabel: string;
  onGallery: () => void;
  onCamera: () => void;
  onCancel: () => void;
};

const CARD_RADIUS = scaleSize(28);
const CARD_PADDING = scaleSize(24);
const ACTION_BUTTON_ICON_SIZE = scaleSize(20);

/**
 * Animated bottom modal to choose Gallery or Camera for a profile image.
 * Visual language matches LogoutModal / AppModal.
 */
const UploadProfileImageModal = ({
  visible,
  title,
  description = "",
  galleryLabel,
  cameraLabel,
  cancelLabel,
  onGallery,
  onCamera,
  onCancel,
}: UploadProfileImageModalProps) => {
  const { colors } = useTheme();
  const [backdropOpacity] = useState(() => new Animated.Value(0));
  const [cardTranslateY] = useState(() => new Animated.Value(48));
  const [cardOpacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!visible) {
      return undefined;
    }

    backdropOpacity.setValue(0);
    cardTranslateY.setValue(48);
    cardOpacity.setValue(0);

    const animation = Animated.parallel([
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.spring(cardTranslateY, {
        toValue: 0,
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
  }, [backdropOpacity, cardOpacity, cardTranslateY, visible]);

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
              transform: [{ translateY: cardTranslateY }],
            },
          ]}
        >
          <View style={[styles.handle, { backgroundColor: colors.divider }]} />

          <View
            style={[
              styles.modalIconContainer,
              {
                backgroundColor: colors.primary + "40",
              },
            ]}
          >
            <ImagePlus
              size={CARD_RADIUS}
              color={colors.primary}
              strokeWidth={2.2}
            />
          </View>
          {/* modal title */}
          {title.trim() ? (
            <HeadingM
              color={colors.textPrimary}
              text={title}
              textAlign="center"
            />
          ) : null}

          {/* modal descritption */}
          {description.trim() ? (
            <MediumText
              color={colors.textPrimary}
              text={description}
              textAlign="center"
              style={styles.description}
            />
          ) : null}

          <View style={styles.actions}>
            {/* Gallery open button */}
            <PrimaryButton
              buttonStyle={styles.primaryButton}
              onPress={onGallery}
              title={galleryLabel}
              rightIcon={
                <Images
                  size={ACTION_BUTTON_ICON_SIZE}
                  color={colors.white}
                  strokeWidth={2.2}
                />
              }
            />

            {/* Camera open button */}
            <PrimaryButton
              buttonStyle={styles.primaryButton}
              onPress={onCamera}
              title={cameraLabel}
              rightIcon={
                <Camera
                  size={ACTION_BUTTON_ICON_SIZE}
                  color={colors.white}
                  strokeWidth={2.2}
                />
              }
            />

            {/* Modal clsoe button */}
            <PrimaryButton
              buttonStyle={[
                styles.cancelButton,
                {
                  backgroundColor: colors.card,
                },
              ]}
              textStyle={{ color: colors.primary }}
              onPress={onCancel}
              title={cancelLabel}
            />
          </View>
        </Animated.View>
      </View>
    </Modal>
  );
};

export default memo(UploadProfileImageModal);

const styles = StyleSheet.create({
  actions: {
    alignItems: "center",
    gap: scaleSize(12),
    marginTop: scaleSize(8),
    width: "100%",
  },
  backdrop: {
    ...StyleSheet.absoluteFill,
  },
  cancelButton: { maxWidth: "100%" },
  card: {
    borderTopLeftRadius: CARD_RADIUS,
    borderTopRightRadius: CARD_RADIUS,
    elevation: 12,
    gap: scaleSize(12),
    paddingBottom: scaleSize(32),
    paddingHorizontal: CARD_PADDING,
    paddingTop: scaleSize(12),
    shadowOffset: { width: 0, height: scaleSize(-6) },
    shadowOpacity: 0.16,
    shadowRadius: scaleSize(24),
    width: "100%",
  },
  description: {
    fontSize: scaleSize(16),
    letterSpacing: 0.2,
    lineHeight: scaleSize(18),
  },
  handle: {
    alignSelf: "center",
    borderRadius: scaleSize(2),
    height: scaleSize(4),
    marginBottom: scaleSize(12),
    width: scaleSize(40),
  },
  modalIconContainer: {
    alignItems: "center",
    alignSelf: "center",
    borderRadius: scaleSize(36),
    justifyContent: "center",
    padding: scaleSize(20),
  },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  primaryButton: {
    alignSelf: "stretch",
    maxWidth: "100%",
  },
});
