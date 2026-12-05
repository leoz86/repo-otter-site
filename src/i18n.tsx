import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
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

export function langFromPathname(pathname: string): Lang {
  return pathname === "/en" || pathname.startsWith("/en/") ? "en" : "zh";
}

export function stripLangPrefix(pathname: string): string {
  if (pathname === "/en" || pathname === "/en/") return "/";
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname || "/";
}

export function localePath(lang: Lang, to: string): string {
  const hashIdx = to.indexOf("#");
  const rawPath = hashIdx >= 0 ? to.slice(0, hashIdx) : to;
  const hash = hashIdx >= 0 ? to.slice(hashIdx) : "";
  const clean = rawPath === "" || rawPath === "/" ? "/" : rawPath.replace(/\/+$/, "");
  if (lang === "en") {
    return (clean === "/" ? "/en" : `/en${clean}`) + hash;
  }
  return clean + hash;
}

function setMeta(selector: string, content: string) {
  const el = document.querySelector<HTMLMetaElement>(selector);
  if (el) el.content = content;
}

function setLinkHref(selector: string, href: string) {
  const el = document.querySelector<HTMLLinkElement>(selector);
  if (el) el.href = href;
}

interface I18nValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLanguage: () => void;
  /** lp builds a locale-prefixed internal route path (e.g. "/releases" -> "/en/releases" when lang === "en"). */
  lp: (to: string) => string;
  /** switchPath returns the mirrored path in the opposite language, preserving the current hash. */
  switchPath: string;
  t: (key: MessageKey) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();

  const lang = langFromPathname(pathname);
  const basePath = stripLangPrefix(pathname);
  const otherLang: Lang = lang === "zh" ? "en" : "zh";
  const switchPath = localePath(otherLang, basePath) + hash;

  const setLang = useCallback(
    (next: Lang) => {
      if (next === lang) return;
      navigate(localePath(next, basePath) + hash);
    },
    [lang, basePath, hash, navigate],
  );

  const toggleLanguage = useCallback(() => {
    navigate(switchPath);
  }, [navigate, switchPath]);

  const lp = useCallback((to: string) => localePath(lang, to), [lang]);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";

    let title = TITLES[lang];
    let desc = DESCRIPTIONS[lang];
    let canonicalBase = "/";
    if (basePath.startsWith("/releases")) {
      title = RELEASE_TITLES[lang];
      desc = RELEASE_DESCRIPTIONS[lang];
      canonicalBase = "/releases";
    } else if (basePath.startsWith("/privacy")) {
      title = PRIVACY_TITLES[lang];
      desc = PRIVACY_DESCRIPTIONS[lang];
      canonicalBase = "/privacy";
    }

    const zhUrl = `${SITE_ORIGIN}${localePath("zh", canonicalBase)}`;
    const enUrl = `${SITE_ORIGIN}${localePath("en", canonicalBase)}`;
    const currentUrl = lang === "en" ? enUrl : zhUrl;

    document.title = title;
    setMeta('meta[name="description"]', desc);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', desc);
    setMeta('meta[property="og:url"]', currentUrl);
    setMeta('meta[property="og:locale"]', lang === "en" ? "en_US" : "zh_CN");
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', desc);
    setLinkHref('link[rel="canonical"]', currentUrl);
    setLinkHref('link[rel="alternate"][hreflang="zh-CN"]', zhUrl);
    setLinkHref('link[rel="alternate"][hreflang="en"]', enUrl);
    setLinkHref('link[rel="alternate"][hreflang="x-default"]', zhUrl);
  }, [lang, basePath]);

  const value = useMemo<I18nValue>(
    () => ({
      lang,
      setLang,
      toggleLanguage,
      lp,
      switchPath,
      t: (key) => translate(lang, key),
    }),
    [lang, setLang, toggleLanguage, lp, switchPath],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used inside I18nProvider");
  return value;
}
