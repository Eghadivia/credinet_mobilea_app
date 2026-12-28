// Maps our translation files to the language codes used by i18next.
import { translations } from "./locales/translations";

export const resources = {
  en: {
    translation: translations.en,
  },
  "en-NG": {
    translation: translations.enNG,
  },
} as const;
