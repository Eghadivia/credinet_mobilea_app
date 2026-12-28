import React, { type PropsWithChildren } from "react";
import {
  ImageBackground,
  type StyleProp,
  StyleSheet,
  View,
  type ViewStyle,
} from "react-native";
import { type Edge, SafeAreaView } from "react-native-safe-area-context";

import { AppBgImage } from "@/assets/images";

type ScreenProviderProps = PropsWithChildren<{
  edges?: Edge[];
  style?: StyleProp<ViewStyle>;
  /** @deprecated Gradients removed — prop kept for call-site compatibility. */
  withGradient?: boolean;
  /** When false, skips `app-bg-image.png` (e.g. splash supplies its own background). */
  withBackgroundImage?: boolean;
}>;

const DEFAULT_EDGES: Edge[] = ["top", "right", "bottom", "left"];

/**
 * Wraps screen content with the shared app background image and safe area handling.
 */
const ScreenProvider = ({
  children,
  edges = DEFAULT_EDGES,
  style,
  withBackgroundImage = true,
}: ScreenProviderProps) => {
  const content = (
    <SafeAreaView edges={edges} style={[styles.container, style]}>
      {children}
    </SafeAreaView>
  );

  if (!withBackgroundImage) {
    return <View style={styles.backgroundImage}>{content}</View>;
  }

  return (
    <ImageBackground
      resizeMode="cover"
      source={AppBgImage}
      style={styles.backgroundImage}
    >
      {content}
    </ImageBackground>
  );
};

export default ScreenProvider;

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  container: {
    flex: 1,
  },
});
