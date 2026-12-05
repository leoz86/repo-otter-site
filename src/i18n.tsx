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
  CLEAN_CACHE_DESCRIPTIONS,
  CLEAN_CACHE_TITLES,
  DESCRIPTIONS,
  DISK_ANALYZER_DESCRIPTIONS,
  DISK_ANALYZER_TITLES,
  PRIVACY_DESCRIPTIONS,
  PRIVACY_TITLES,
  RELEASE_DESCRIPTIONS,
  RELEASE_TITLES,
  TITLES,
  VS_DESCRIPTIONS,
  VS_TITLES,
  translate,
  type Lang,
  type MessageKey,
} from "./lib/i18n";

const SITE_ORIGIN = "https://www.repootter.dev";
const LANG_PREF_KEY = "repootter:lang-pref";
const BOT_UA_RE =
  /bot|crawl|spider|slurp|mediapartners|bingpreview|facebookexternalhit|twitterbot|linkedinbot|whatsapp|telegrambot|slackbot|discordbot|applebot|yandex|baiduspider|sogou|bytespider|gptbot|claudebot|perplexitybot|lighthouse|headlesschrome/i;

export function saveLangPref(lang: Lang) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(LANG_PREF_KEY, lang);
  } catch {
    // Ignore storage errors in private browsing modes.
  }
}

function readLangPref(): Lang | null {
  if (typeof window === "undefined") return null;
  try {
    const val = window.localStorage.getItem(LANG_PREF_KEY);
    return val === "zh" || val === "en" ? val : null;
  } catch {
    return null;
  }
}

function detectBrowserLang(): Lang {
  if (typeof navigator === "undefined") return "zh";
  const candidates =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];
  for (const entry of candidates) {
    if (!entry) continue;
    const lower = entry.toLowerCase();
    if (lower.startsWith("zh")) return "zh";
    return "en";
  }
  return "zh";
}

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
      saveLangPref(next);
      if (next === lang) return;
      navigate(localePath(next, basePath) + hash);
    },
    [lang, basePath, hash, navigate],
  );

  const toggleLanguage = useCallback(() => {
    saveLangPref(otherLang);
    navigate(switchPath);
  }, [navigate, otherLang, switchPath]);

  // On first visit to the root path ("/") by a real browser (not a search
  // crawler), redirect smoothly to /en when the browser language is non-Chinese
  // unless the user has explicitly chosen a language before. Keeping "/" HTTP 200
  // preserves bilingual SEO indexing while matching browser language for visitors.
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (pathname !== "/" && pathname !== "") return;
    if (BOT_UA_RE.test(navigator.userAgent || "")) return;
    const saved = readLangPref();
    if (saved) {
      if (saved === "en") {
        navigate(`/en${hash}`, { replace: true });
      }
      return;
    }
    if (detectBrowserLang() === "en") {
      navigate(`/en${hash}`, { replace: true });
    }
  }, [pathname, hash, navigate]);

  const lp = useCallback((to: string) => localePath(lang, to), [lang]);

  useEffect(() => {
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";

    let title = TITLES[lang];
    let desc = DESCRIPTIONS[lang];
    let canonicalBase = "/";
    if (basePath.startsWith("/clean-dev-cache")) {
      title = CLEAN_CACHE_TITLES[lang];
      desc = CLEAN_CACHE_DESCRIPTIONS[lang];
      canonicalBase = "/clean-dev-cache";
    } else if (basePath.startsWith("/disk-space-analyzer")) {
      title = DISK_ANALYZER_TITLES[lang];
      desc = DISK_ANALYZER_DESCRIPTIONS[lang];
      canonicalBase = "/disk-space-analyzer";
    } else if (basePath.startsWith("/vs/npkill-wiztree")) {
      title = VS_TITLES[lang];
      desc = VS_DESCRIPTIONS[lang];
      canonicalBase = "/vs/npkill-wiztree";
    } else if (basePath.startsWith("/releases")) {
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
