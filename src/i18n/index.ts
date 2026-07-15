import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import en from "../locales/en.json";
import ar from "../locales/ar.json";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      ar: { translation: ar },
      en: { translation: en },
    },
    lng: "ar",
    fallbackLng: "ar",
    supportedLngs: ["en", "ar"],
    interpolation: { escapeValue: false },
    pluralResolver: {
      plurals: {
        en(n) {
          return n === 1 ? "one" : "other";
        },
        ar(n) {
          if (n === 0) return "zero";
          if (n === 1) return "one";
          if (n === 2) return "two";
          if (n % 100 >= 3 && n % 100 <= 10) return "few";
          if (n % 100 >= 11 && n % 100 <= 99) return "many";
          return "other";
        },
      },
    },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
    },
  });

export default i18n;
