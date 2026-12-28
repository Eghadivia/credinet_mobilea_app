import { useCallback } from "react";
import { useTranslation as useI18nextTranslation } from "react-i18next";

import {
  setLanguage as setLanguageAction,
  toggleLanguage as toggleLanguageAction,
  useAppDispatch,
  useAppSelector,
} from "@/redux";

import type { SupportedLanguage, TranslationKey, ValidationErrorKey } from "./types";

export type UseTranslationResult = {
  t: (key: TranslationKey) => string;
  /** Returns translated validation text, or `""` when there is no error key. */
  validationMessage: (key: ValidationErrorKey | null | undefined) => string;
  language: SupportedLanguage;
  changeLanguage: (nextLanguage: SupportedLanguage) => void;
  toggleLanguage: () => void;
};

/**
 * Use this hook to get translated text in any screen.
 *
 * Example:
 * const { t, language, changeLanguage } = useTranslation();
 * t("welcome");
 */
export const useTranslation = (): UseTranslationResult => {
  const { t: translate } = useI18nextTranslation();
  const dispatch = useAppDispatch();
  const language = useAppSelector((state) => state.language.language);

  const changeLanguage = useCallback(
    (nextLanguage: SupportedLanguage) => {
      dispatch(setLanguageAction(nextLanguage));
    },
    [dispatch],
  );

  const toggleLanguage = useCallback(() => {
    dispatch(toggleLanguageAction());
  }, [dispatch]);

  const t = useCallback(
    (key: TranslationKey): string => translate(key),
    [translate],
  );

  const validationMessage = useCallback(
    (key: ValidationErrorKey | null | undefined): string => {
      if (!key) {
        return "";
      }

      return translate(key);
    },
    [translate],
  );

  return {
    t,
    validationMessage,
    language,
    changeLanguage,
    toggleLanguage,
  };
};
