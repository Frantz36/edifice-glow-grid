import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import fr from "./fr.json";
import en from "./en.json";

const STORAGE_KEY = "2hnour-lang";

i18n.use(initReactI18next).init({
  resources: {
    fr: { translation: fr },
    en: { translation: en },
  },
  // Le serveur et le premier rendu client utilisent la même langue (hydratation)
  lng: "fr",
  fallbackLng: "fr",
  supportedLngs: ["fr", "en"],
  // CRITIQUE : init synchrone pour que les clés soient dispo avant le 1er render
  initImmediate: false,
  interpolation: {
    escapeValue: false,
  },
});

// À appeler côté client, après l'hydratation : applique la langue du visiteur
export function applyUserLanguage() {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(STORAGE_KEY);
  } catch {
    // stockage indisponible
  }

  const preferred = [saved, ...navigator.languages]
    .map((lang) => lang?.slice(0, 2))
    .find((lang) => lang === "fr" || lang === "en");

  i18n.changeLanguage(preferred ?? "fr");
}

if (typeof window !== "undefined") {
  i18n.on("languageChanged", (lang) => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // stockage indisponible
    }
  });
}

export default i18n;
