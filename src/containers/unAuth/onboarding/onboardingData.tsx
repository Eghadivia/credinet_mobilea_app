import React from "react";

import {
  OnboardingStepFiveIcon,
  OnboardingStepFourIcon,
  OnboardingStepOneIcon,
  OnboardingStepThreeIcon,
  OnboardingStepTwoIcon,
} from "@/assets/svg";
import { isAndroid, scaleSize } from "@/utils/responsiveSize";

import OnboardingFinalIllustration from "./components/OnboardingFinalIllustration";

export type OnboardingSlide = {
  descriptionKey:
    | "onboardingDescriptionOne"
    | "onboardingDescriptionTwo"
    | "onboardingDescriptionThree"
    | "onboardingDescriptionFour"
    | "onboardingDescriptionFive"
    | "onboardingDescriptionSix";
  image: React.ReactNode;
  key: string;
  titleKey:
    | "onboardingTitleOne"
    | "onboardingTitleTwo"
    | "onboardingTitleThree"
    | "onboardingTitleFour"
    | "onboardingTitleFive"
    | "onboardingTitleSix";
};

const ILLUSTRATION_HEIGHT = isAndroid ? scaleSize(260) : scaleSize(250);
const ILLUSTRATION_WIDTH = isAndroid ? scaleSize(245) : scaleSize(235);

/** Builds a slide illustration at the locked onboarding size. */
const renderStepIcon = (Icon: React.FC<{ height: number; width: number }>) => (
  <Icon height={ILLUSTRATION_HEIGHT} width={ILLUSTRATION_WIDTH} />
);

/** Onboarding slides — steps 1–5 feature copy; step 6 is the final hero slide. */
export const onboardingData: OnboardingSlide[] = [
  {
    descriptionKey: "onboardingDescriptionOne",
    image: renderStepIcon(OnboardingStepOneIcon),
    key: "slide-1",
    titleKey: "onboardingTitleOne",
  },
  {
    descriptionKey: "onboardingDescriptionTwo",
    image: renderStepIcon(OnboardingStepTwoIcon),
    key: "slide-2",
    titleKey: "onboardingTitleTwo",
  },
  {
    descriptionKey: "onboardingDescriptionThree",
    image: renderStepIcon(OnboardingStepThreeIcon),
    key: "slide-3",
    titleKey: "onboardingTitleThree",
  },
  {
    descriptionKey: "onboardingDescriptionFour",
    image: renderStepIcon(OnboardingStepFourIcon),
    key: "slide-4",
    titleKey: "onboardingTitleFour",
  },
  {
    descriptionKey: "onboardingDescriptionFive",
    image: renderStepIcon(OnboardingStepFiveIcon),
    key: "slide-5",
    titleKey: "onboardingTitleFive",
  },
  {
    descriptionKey: "onboardingDescriptionSix",
    image: <OnboardingFinalIllustration />,
    key: "slide-6",
    titleKey: "onboardingTitleSix",
  },
];
