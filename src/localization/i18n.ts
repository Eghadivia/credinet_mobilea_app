// Initializes i18next and connects it to React for app-wide translations.
import i18next from "i18next";
import { initReactI18next } from "react-i18next";

import type { SupportedLanguage } from "@/localization/types";
import { loadPersistedSliceState, persistKeys } from "@/redux/persist/mmkvStorage";

import { resources } from "./resources";

const initialLanguage = loadPersistedSliceState<{ language: SupportedLanguage }>(
  persistKeys.language,
  { language: "en" },
).language;

// eslint-disable-next-line import/no-named-as-default-member
void i18next.use(initReactI18next).init({
  resources,
  lng: initialLanguage,
  fallbackLng: "en",
  compatibilityJSON: "v4",
  interpolation: {
    escapeValue: false,
  },
});

export default i18next;
