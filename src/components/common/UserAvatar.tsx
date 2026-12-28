import React, { memo } from "react";
import { Image, StyleSheet, View } from "react-native";

import { ActiveProfileIcon } from "@/assets/svg";
import { sizes } from "@/theme/sizes";
import { useTheme } from "@/theme/useTheme";
import { scaleSize } from "@/utils/responsiveSize";

export type UserAvatarProps = {
  imageUri?: string | null;
  size?: number;
  testID?: string;
};

const AVATAR_BORDER_WIDTH = scaleSize(2);

/**
 * Circular profile avatar with a solid primary fallback when no image is set.
 */
const UserAvatar = ({
  imageUri,
  size = sizes.avatarMd,
  testID,
}: UserAvatarProps) => {
  const { colors } = useTheme();
  const diameter = size;
  const radius = diameter / 2;

  return (
    <View
      style={[
        styles.container,
        {
          borderColor: colors.avatarRingBorder,
          borderRadius: radius,
          borderWidth: AVATAR_BORDER_WIDTH,
          height: diameter,
          width: diameter,
        },
      ]}
      testID={testID}
    >
      {imageUri?.trim() ? (
        <Image source={{ uri: imageUri.trim() }} style={styles.image} />
      ) : (
        <View
          style={[styles.fallback, { backgroundColor: colors.primary }]}
        >
          <ActiveProfileIcon
            color={colors.white}
            height={sizes.iconSm}
            width={sizes.iconSm}
          />
        </View>
      )}
    </View>
  );
};

export default memo(UserAvatar);

const styles = StyleSheet.create({
  container: {
    overflow: "hidden",
  },
  fallback: {
    alignItems: "center",
    flex: 1,
    justifyContent: "center",
  },
  image: {
    height: "100%",
    resizeMode: "cover",
    width: "100%",
  },
});
