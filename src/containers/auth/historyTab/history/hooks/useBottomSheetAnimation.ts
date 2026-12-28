import { useEffect, useState } from "react";
import { Animated } from "react-native";

/**
 * Provides animated values for the bottom sheet entrance animation.
 */
export const useBottomSheetAnimation = () => {
  const [backdropOpacity] = useState(() => new Animated.Value(0));
  const [cardTranslateY] = useState(() => new Animated.Value(40));
  const [cardOpacity] = useState(() => new Animated.Value(0));

  useEffect(() => {
    backdropOpacity.setValue(0);
    cardTranslateY.setValue(40);
    cardOpacity.setValue(0);

    /**
     * Runs the backdrop fade-in and bottom sheet entrance animations.
     */
    const animation = Animated.parallel([
      Animated.timing(backdropOpacity, {
        toValue: 1,
        duration: 220,
        useNativeDriver: true,
      }),
      Animated.timing(cardOpacity, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.spring(cardTranslateY, {
        toValue: 0,
        damping: 18,
        stiffness: 180,
        mass: 0.85,
        useNativeDriver: true,
      }),
    ]);

    animation.start();

    return () => animation.stop();
  }, [backdropOpacity, cardOpacity, cardTranslateY]);

  return {
    backdropOpacity,
    cardOpacity,
    cardTranslateY,
  };
};
