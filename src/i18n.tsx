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
  DESCRIPTIONS,
  PRIVACY_DESCRIPTIONS,
  PRIVACY_TITLES,
  RELEASE_DESCRIPTIONS,
  RELEASE_TITLES,
  TITLES,
  translate,
  type Lang,
  type MessageKey,
} from "./lib/i18n";

const SITE_ORIGIN = "https://www.repootter.dev";

function setMeta(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.content = content;
}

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
    let title = TITLES[lang];
    let desc = DESCRIPTIONS[lang];
    let canonicalPath = "/";
    if (pathname.startsWith("/releases")) {
      title = RELEASE_TITLES[lang];
      desc = RELEASE_DESCRIPTIONS[lang];
      canonicalPath = "/releases";
    } else if (pathname.startsWith("/privacy")) {
      title = PRIVACY_TITLES[lang];
      desc = PRIVACY_DESCRIPTIONS[lang];
      canonicalPath = "/privacy";
    }
    const url = `${SITE_ORIGIN}${canonicalPath}`;
    document.title = title;
    setMeta('meta[name="description"]', desc);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', desc);
    setMeta('meta[property="og:url"]', url);
    setMeta('meta[property="og:locale"]', lang === "en" ? "en_US" : "zh_CN");
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', desc);
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = url;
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
