import React from "react";
import { FlatList, View } from "react-native";

import { AppStatusBar, FooterFeatures } from "@/components/common";
import { useTranslation } from "@/localization";
import ScreenProvider from "@/providers/ScreenProvider";

import BottomButton from "./components/BottomButton";
import PaginationDots from "./components/PaginationDots";
import useOnboardingScreen from "./hooks/useOnboardingScreen";
import { onboardingData } from "./onboardingData";
import OnboardingItem from "./OnboardingItem";
import styles from "./Styles";

const LAST_PAGE_INDEX = onboardingData.length - 1;

/**
 * First-launch onboarding flow shown before login.
 * Background comes from ScreenProvider `AppBgImage` only — no solid fill.
 */
const OnboardingScreen = () => {
  const { t } = useTranslation();
  const {
    currentPage,
    handleMomentumScrollEnd,
    handlePrimaryAction,
    isLastPage,
    listRef,
    width,
  } = useOnboardingScreen();

  return (
    <ScreenProvider>
      <AppStatusBar />
      <View style={styles.container}>
        <FlatList
          ref={listRef}
          data={onboardingData}
          getItemLayout={(_, index) => ({
            index,
            length: width,
            offset: width * index,
          })}
          horizontal
          keyExtractor={(item) => item.key}
          onMomentumScrollEnd={handleMomentumScrollEnd}
          pagingEnabled
          renderItem={({ item, index }) => {
            const isLastStep = index === LAST_PAGE_INDEX;

            return (
              <View style={[styles.slide, { width }]}>
                <OnboardingItem
                  description={t(item.descriptionKey)}
                  heroDescription={
                    isLastStep
                      ? t("onboardingHeroDescriptionFinal")
                      : t("onboardingHeroDescription")
                  }
                  image={item.image}
                  isLastStep={isLastStep}
                  title={t(item.titleKey)}
                />
              </View>
            );
          }}
          showsHorizontalScrollIndicator={false}
          style={styles.list}
        />
        <View
          style={[styles.controlsWrap, isLastPage && styles.controlsWrapFinal]}
        >
          <View
            pointerEvents={isLastPage ? "none" : "auto"}
            style={[styles.dotsRow, isLastPage && styles.dotsRowHidden]}
          >
            {onboardingData.map((item, index) => (
              <PaginationDots key={item.key} selected={index === currentPage} />
            ))}
          </View>
        </View>
        <BottomButton
          label={
            isLastPage ? t("onboardingGetStarted") : t("onboardingContinue")
          }
          onPress={handlePrimaryAction}
        />
        <View style={styles.footerWrap}>
          <FooterFeatures />
        </View>
      </View>
    </ScreenProvider>
  );
};

export default OnboardingScreen;
