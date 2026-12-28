import { WifiOff } from "lucide-react-native";
import React, { memo, useCallback, useEffect, useState } from "react";
import { Animated, Modal, StyleSheet, View } from "react-native";

import { Caption, HeadingM, PrimaryButton } from "@/components/common";
import { useNetworkStatus } from "@/hooks/useNetworkStatus";
import { useTranslation } from "@/localization";
import { useTheme } from "@/theme";
import { scaleSize } from "@/utils/responsiveSize";

const CARD_RADIUS = scaleSize(24);
const CARD_PADDING = scaleSize(24);
const ICON_SIZE = scaleSize(48);
const WIFI_ICON_SIZE = scaleSize(24);

/**
 * Global offline modal — visibility is driven solely by NetworkProvider.
 */
const NoInternetModal = () => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const { isOffline, refresh } = useNetworkStatus();
  const [isRetrying, setIsRetrying] = useState(false);
  const [backdropOpacity] = useState(() => new Animated.Value(0));
  const [cardScale] = useState(() => new Animated.Value(0.92));
  const [cardOpacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    if (!isOffline) {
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
  }, [backdropOpacity, cardOpacity, cardScale, isOffline]);

  /**
   * Re-checks connectivity; modal stays open if the device is still offline.
   */
  const handleRetry = useCallback(() => {
    if (isRetrying) {
      return;
    }

    setIsRetrying(true);

    void refresh().finally(() => {
      setIsRetrying(false);
    });
  }, [isRetrying, refresh]);

  return (
    <Modal
      animationType="none"
      onRequestClose={handleRetry}
      transparent
      visible={isOffline}
    >
      <View style={styles.overlay}>
        <Animated.View
          pointerEvents="none"
          style={[
            styles.backdrop,
            { backgroundColor: colors.modalBackdrop, opacity: backdropOpacity },
          ]}
        />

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
            style={[styles.iconWrap, { backgroundColor: `${colors.primary}1A` }]}
          >
            <WifiOff color={colors.primary} size={WIFI_ICON_SIZE} />
          </View>

          <HeadingM
            color={colors.textPrimary}
            text={t("noInternetTitle")}
            textAlign="center"
          />
          <Caption
            color={colors.muted}
            style={styles.message}
            text={t("noInternetMessage")}
            textAlign="center"
          />

          <PrimaryButton
            loading={isRetrying}
            onPress={handleRetry}
            title={t("retry")}
          />
        </Animated.View>
      </View>
    </Modal>
  );
};

export default memo(NoInternetModal);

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
  message: {
    lineHeight: scaleSize(22),
  },
  overlay: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: scaleSize(24),
  },
});
