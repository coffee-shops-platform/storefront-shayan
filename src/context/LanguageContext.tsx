"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { translations } from "@/data/translations";

export type Language = "en" | "de";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined,
);

type TranslationNode = string | { [key: string]: TranslationNode };

/** Walks a dot-path through the translation tree; undefined when missing. */
function resolve(tree: TranslationNode, keys: string[]): string | undefined {
  let current: TranslationNode | undefined = tree;
  for (const key of keys) {
    if (current && typeof current === "object" && key in current) {
      current = current[key];
    } else {
      return undefined;
    }
  }
  return typeof current === "string" ? current : undefined;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("de");

  // Sync the client-only saved language after hydration. Must happen in an
  // effect (not a lazy initializer): SSR always renders "de", so reading
  // localStorage during the first client render would cause a hydration
  // mismatch for users who saved "en".
  useEffect(() => {
    const savedLang = localStorage.getItem("language");
    if (savedLang === "en" || savedLang === "de") {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLanguageState(savedLang);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("language", lang);
  };

  // Translation helper: current language, falling back to English, falling
  // back to the key path itself.
  const t = (keyPath: string): string => {
    const keys = keyPath.split(".");
    return (
      resolve(translations[language], keys) ??
      resolve(translations.en, keys) ??
      keyPath
    );
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
