"use client";

import React, { useEffect, useRef, useState } from "react";
import "@/src/i18n";
import i18n from "@/src/i18n";

const LANG_KEY = "site-lang";
const SUPPORTED = ["en", "de", "fr", "ru"];

interface I18nProviderProps {
  children: React.ReactNode;
  initialLang?: string;
}

export default function I18nProvider({ children, initialLang = "en" }: I18nProviderProps) {
  // Язык из адреса ставится до первой отрисовки, поэтому английский не мигает.
  // На сервере язык задаётся для каждого запроса заново.
  if (typeof window === "undefined") {
    if (i18n.language !== initialLang) i18n.changeLanguage(initialLang);
  } else if (initialLang !== "en" && i18n.language !== initialLang) {
    i18n.changeLanguage(initialLang);
  }

  const [isReady, setIsReady] = useState(i18n.isInitialized);
  const restoredRef = useRef(false);

  useEffect(() => {
    const apply = (lng: string) => {
      document.documentElement.lang = (lng || "en").split("-")[0];
    };

    const onChanged = (lng: string) => {
      apply(lng);
      if (!restoredRef.current) return;
      try {
        localStorage.setItem(LANG_KEY, lng);
      } catch {
        /* localStorage недоступен */
      }
    };

    const restore = () => {
      // Если язык задан адресом, сохранённый выбор не трогаем
      if (initialLang === "en") {
        try {
          const saved = localStorage.getItem(LANG_KEY);
          if (saved && SUPPORTED.includes(saved) && saved !== i18n.language) {
            i18n.changeLanguage(saved);
          }
        } catch {
          /* не критично */
        }
      }
      restoredRef.current = true;
      apply(i18n.language);
      setIsReady(true);
    };

    i18n.on("languageChanged", onChanged);

    if (i18n.isInitialized) {
      restore();
    } else {
      i18n.on("initialized", restore);
    }

    return () => {
      i18n.off("languageChanged", onChanged);
      i18n.off("initialized", restore);
    };
  }, [initialLang]);

  if (!isReady) {
    return null;
  }

  return <>{children}</>;
}