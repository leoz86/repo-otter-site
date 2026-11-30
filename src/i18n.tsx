import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useLocation } from "react-router-dom";
import { LANGUAGES, RELEASE_TITLES, TITLES, translate, type Lang, type MessageKey } from "./lib/i18n";

/** The language of the site, and the text in it. */
interface I18nValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  /** t gives the text of a key in the language of the site. */
  t: (key: MessageKey) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

/** The key the language is kept under in the browser. */
const STORED = "repootter-lang";

/** readLang is the language the visitor used last, if the browser knows it. */
function readLang(): Lang {
  if (typeof window === "undefined") return "zh-CN";
  try {
    const saved = window.localStorage.getItem(STORED);
    if (saved && LANGUAGES.some((item) => item.key === saved)) return saved as Lang;
  } catch {
    // The browser may not let us read it; the default is fine.
  }
  return "zh-CN";
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readLang);
  const { pathname } = useLocation();

  // The language is written down, and the page says which one it is in.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORED, lang);
    } catch {
      // Not being able to remember it is no reason to stop.
    }
    document.documentElement.lang = lang === "en-US" ? "en" : "zh-CN";
  }, [lang]);

  // The title says which page is open: the release history has one of
  // its own.
  useEffect(() => {
    const releases = pathname.startsWith("/releases");
    document.title = releases ? RELEASE_TITLES[lang] : TITLES[lang];
  }, [lang, pathname]);

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      setLang: setLangState,
      t: (key) => translate(lang, key),
    }),
    [lang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/** useI18n gives the language and the text of the site. */
export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}
