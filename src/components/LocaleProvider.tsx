"use client";

import { createContext, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { getCopy, type Locale } from "@/config/translations";

const LocaleContext = createContext<{ locale: Locale; setLocale: (locale: Locale) => void } | null>(null);
const allowed: Locale[] = ["en", "ru", "uk", "ka", "es"];

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("portfolio-locale-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("portfolio-locale-change", callback);
  };
}

function getSnapshot(): Locale {
  const saved = window.localStorage.getItem("portfolio-locale") as Locale | null;
  return saved && allowed.includes(saved) ? saved : "en";
}

function setSavedLocale(locale: Locale) {
  window.localStorage.setItem("portfolio-locale", locale);
  window.dispatchEvent(new Event("portfolio-locale-change"));
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useSyncExternalStore(subscribe, getSnapshot, () => "en" as Locale);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return <LocaleContext.Provider value={{ locale, setLocale: setSavedLocale }}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const context = useContext(LocaleContext);
  if (!context) throw new Error("useLocale must be used inside LocaleProvider");
  return { ...context, copy: getCopy(context.locale) };
}
