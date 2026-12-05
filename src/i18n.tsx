import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useLocation } from "react-router-dom";
import {
  PRIVACY_TITLES,
  RELEASE_TITLES,
  TITLES,
  translate,
  type Lang,
  type MessageKey,
} from "./lib/i18n";

interface I18nValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLanguage: () => void;
  t: (key: MessageKey) => string;
}

const I18nContext = createContext<I18nValue | null>(null);
const STORED = "repootter-lang";

function readLang(): Lang {
  if (typeof window === "undefined") return "zh";
  try {
    const saved = window.localStorage.getItem(STORED);
    if (saved === "en" || saved === "en-US") return "en";
    if (saved === "zh" || saved === "zh-CN") return "zh";
  } catch {
    // ignore storage errors
  }
  return "zh";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang);
  const { pathname } = useLocation();

  useEffect(() => {
    try {
      window.localStorage.setItem(STORED, lang);
    } catch {
      // ignore storage errors
    }
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";
  }, [lang]);

  useEffect(() => {
    if (pathname.startsWith("/releases")) {
      document.title = RELEASE_TITLES[lang];
    } else if (pathname.startsWith("/privacy")) {
      document.title = PRIVACY_TITLES[lang];
    } else {
      document.title = TITLES[lang];
    }
  }, [lang, pathname]);

  const toggleLanguage = useCallback(() => {
    setLangState((prev) => (prev === "zh" ? "en" : "zh"));
  }, []);

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      setLang: setLangState,
      toggleLanguage,
      t: (key) => translate(lang, key),
    }),
    [lang, toggleLanguage],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}
