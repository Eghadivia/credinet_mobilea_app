import React, { useState } from "react";
import { Image, StyleSheet, View } from "react-native";

import { AppLogo } from "@/assets/images";
import { HorizontalLineIcon } from "@/assets/svg";
import {
  OnboardingFeatureDescription,
  OnboardingFeatureTitle,
  OnboardingHero,
  OnboardingHeroDescription,
} from "@/components/common";
import { useTranslation } from "@/localization";
import { fontFamily, spacing, useTheme } from "@/theme";
import { isIPad } from "@/utils/platform";
import { scaleSize } from "@/utils/responsiveSize";

type OnboardingItemProps = {
  description: string;
  heroDescription: string;
  image: React.ReactNode;
  isLastStep: boolean;
  title: string;
};

/**
 * Renders one onboarding page: logo, hero copy, illustration, feature text.
 */
const OnboardingItem = ({
  description,
  heroDescription,
  image,
  isLastStep,
  title,
}: OnboardingItemProps) => {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const [frameHeight, setFrameHeight] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);

  /**
   * scaleSize follows screen width only, so the slide outgrows the iPad's
   * shorter aspect ratio. Shrinks the whole slide to fit the space available.
   */
  const fitScale =
    isIPad && frameHeight > 0 && contentHeight > frameHeight
      ? frameHeight / contentHeight
      : 1;

  /** Renders the hero title with red accent words matching Figma. */
  const renderHeroTitle = () => {
    if (isLastStep) {
      return (
        <View style={styles.heroTitleWrap}>
          <OnboardingHero
            text={t("onboardingFinalHeroLineOne")}
            textAlign="center"
          />
          <OnboardingHero
            text={t("onboardingFinalHeroLineTwo")}
            textAlign="center"
          />
          <OnboardingHero
            color={colors.primary}
            text={t("onboardingFinalHeroLineThreeAccent")}
            textAlign="center"
          />
        </View>
      );
    }

    return (
      <View style={styles.heroTitleWrap}>
        <OnboardingHero text={t("onboardingHeroLineOne")} textAlign="center" />
        <OnboardingHero textAlign="center">
          {t("onboardingHeroLineTwoPrefix")}
          <OnboardingHero
            color={colors.primary}
            text={t("onboardingHeroLineTwoAccent")}
          />
        </OnboardingHero>
      </View>
    );
  };

  return (
    <View
      onLayout={(event) => setFrameHeight(event.nativeEvent.layout.height)}
      style={styles.fitFrame}
    >
      <View
        onLayout={(event) => setContentHeight(event.nativeEvent.layout.height)}
        style={[
          styles.container,
          isLastStep && styles.containerFinal,
          isIPad && styles.containerFit,
          { transform: [{ scale: fitScale }] },
        ]}
      >
        <Image source={AppLogo} style={styles.logo} />
        {renderHeroTitle()}
        <HorizontalLineIcon
          height={scaleSize(1)}
          style={styles.divider}
          width={scaleSize(69)}
        />
        <OnboardingHeroDescription
          style={[
            styles.heroDescription,
            isLastStep && styles.heroDescriptionFinal,
          ]}
          text={heroDescription}
          textAlign="center"
        />
        <View style={[styles.imageWrap, isLastStep && styles.imageWrapFinal]}>
          {image}
        </View>
        {isLastStep ? null : (
          <>
            <OnboardingFeatureTitle
              style={styles.featureTitle}
              text={title}
              textAlign="center"
            />
            <OnboardingFeatureDescription
              style={styles.featureDescription}
              text={description}
              textAlign="center"
            />
          </>
        )}
      </View>
    </View>
  );
};

export default OnboardingItem;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    flex: 1,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
  },
  containerFinal: {
    paddingHorizontal: 0,
  },
  containerFit: {
    flex: 0,
    transformOrigin: "top",
  },
  divider: {
    alignSelf: "center",
    marginVertical: spacing.md,
  },
  featureDescription: {
    marginTop: scaleSize(4),
    maxWidth: scaleSize(300),
  },
  featureTitle: {
    marginTop: spacing.xs,
  },
  fitFrame: {
    flex: 1,
  },
  heroDescription: {
    maxWidth: scaleSize(320),
    paddingHorizontal: spacing.lg,
  },
  heroDescriptionFinal: {
    fontFamily: fontFamily.light,
    paddingHorizontal: scaleSize(30),
    width: "100%",
  },
  heroTitleWrap: {
    alignItems: "center",
    marginTop: spacing.md,
    maxWidth: scaleSize(340),
  },
  imageWrap: {
    alignItems: "center",
    justifyContent: "center",
    marginVertical: spacing.md,
    width: "100%",
  },
  imageWrapFinal: {
    justifyContent: "flex-end",
    marginTop: spacing.xs,
    width: "100%",
  },
  logo: {
    height: scaleSize(72),
    marginTop: spacing["3xl"],
    resizeMode: "contain",
    width: scaleSize(230),
  },
});
