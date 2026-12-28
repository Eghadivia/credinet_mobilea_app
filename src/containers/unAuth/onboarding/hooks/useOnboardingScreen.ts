import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  type FlatList,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  useWindowDimensions,
} from "react-native";

import { useOnboarding } from "@/hooks/useOnboarding";
import RouteEnum from "@/navigation/RouteEnum";
import type { UnAuthStackParamList } from "@/navigation/RouteTypes";

import { onboardingData, type OnboardingSlide } from "../onboardingData";

const AUTO_ADVANCE_MS = 2500;

const LAST_PAGE_INDEX = onboardingData.length - 1;

type OnboardingNavigationProp = NativeStackNavigationProp<
  UnAuthStackParamList,
  typeof RouteEnum.ONBOARDING
>;

/**
 * All logic of Onboarding screen
 */
const useOnboardingScreen = () => {
  const listRef = useRef<FlatList<OnboardingSlide>>(null);
  const navigation = useNavigation<OnboardingNavigationProp>();
  const { width } = useWindowDimensions();
  const { complete } = useOnboarding();
  const [currentPage, setCurrentPage] = useState(0);
  const isLastPage = currentPage === LAST_PAGE_INDEX;

  /** Saves onboarding completion and navigates to login. */
  const handleDone = useCallback((): void => {
    complete();
    navigation.replace(RouteEnum.LOGIN);
  }, [complete, navigation]);

  /** Scrolls to the next slide; no-op on the final step. */
  const goToNextSlide = useCallback((): void => {
    if (currentPage >= LAST_PAGE_INDEX) {
      return;
    }

    listRef.current?.scrollToIndex({
      animated: true,
      index: currentPage + 1,
    });
  }, [currentPage]);

  /** Advances on button press, or finishes onboarding on step 6. */
  const handlePrimaryAction = useCallback((): void => {
    if (isLastPage) {
      handleDone();
      return;
    }

    goToNextSlide();
  }, [goToNextSlide, handleDone, isLastPage]);

  /** Auto-advances steps 1–5 every 2.5s; step 6 requires manual Get Started. */
  useEffect(() => {
    if (isLastPage) {
      return undefined;
    }

    const timer = setInterval(goToNextSlide, AUTO_ADVANCE_MS);

    return () => clearInterval(timer);
  }, [goToNextSlide, isLastPage]);

  /** Syncs pagination dots with the visible swipe page. */
  const handleMomentumScrollEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ): void => {
    const nextIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentPage(nextIndex);
  };

  return {
    currentPage,
    handleMomentumScrollEnd,
    handlePrimaryAction,
    isLastPage,
    listRef,
    width,
  };
};

export default useOnboardingScreen;
