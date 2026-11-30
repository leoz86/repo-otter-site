import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Download, Globe, Menu, X } from "lucide-react";
import { LANGUAGES, type MessageKey } from "../lib/i18n";
import { useI18n } from "../i18n";

/** LINKS are the sections of the home page, and the release history,
 *  which has a page of its own. */
const LINKS: { href: string; key: MessageKey }[] = [
  { href: "#features", key: "navFeatures" },
  { href: "#interface", key: "navInterface" },
  { href: "#space", key: "navSpace" },
  { href: "#reclaim", key: "navReclaim" },
  { href: "#cleanup", key: "navCleanup" },
  { href: "#rules", key: "navRules" },
  { href: "#editors", key: "navEditors" },
  { href: "#privacy", key: "navPrivacy" },
  { href: "/releases", key: "navReleases" },
  { href: "#faq", key: "navFaq" },
];

export function Nav() {
  const { t, lang, setLang } = useI18n();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [languages, setLanguages] = useState(false);
  const languageBox = useRef<HTMLDivElement | null>(null);

  // The bar turns solid once the page is scrolled a little.
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The list of languages closes when the visitor clicks away.
  useEffect(() => {
    if (!languages) return;
    const onDown = (event: MouseEvent) => {
      if (!languageBox.current?.contains(event.target as Node)) setLanguages(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLanguages(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [languages]);

  const current = LANGUAGES.find((item) => item.key === lang) ?? LANGUAGES[0]!;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur-xl transition ${
        solid ? "border-b border-line bg-canvas/95" : "border-b border-transparent bg-canvas/70"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-5 xl:gap-5">
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <img src="/images/icon-small.png" alt="" className="h-8 w-8 rounded-[9px]" />
          <span className="text-[15px] font-semibold tracking-tight">{t("brand")}</span>
        </Link>

        <nav className="ml-auto hidden items-center gap-4 whitespace-nowrap xl:flex">
          {LINKS.map((link) =>
            link.href.startsWith("/") ? (
              <Link
                key={link.href}
                to={link.href}
                className="text-[13px] text-muted transition hover:text-ink"
              >
                {t(link.key)}
              </Link>
            ) : (
              <Link
                key={link.href}
                to={`/${link.href}`}
                className="text-[13px] text-muted transition hover:text-ink"
              >
                {t(link.key)}
              </Link>
            ),
          )}
        </nav>

        <div ref={languageBox} className="relative ml-auto xl:ml-0">
          <button
            onClick={() => setLanguages((value) => !value)}
            title={t("navLanguage")}
            aria-haspopup="menu"
            aria-expanded={languages}
            className="flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-[12px] text-muted transition hover:border-line-strong hover:text-ink"
          >
            <Globe size={13} />
            {current.short}
          </button>
          {languages && (
            <div
              role="menu"
              className="absolute right-0 top-9 z-50 w-36 overflow-hidden rounded-lg border border-line bg-panel p-1 shadow-lg"
            >
              {LANGUAGES.map((item) => (
                <button
                  key={item.key}
                  role="menuitem"
                  onClick={() => {
                    setLang(item.key);
                    setLanguages(false);
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] text-ink transition hover:bg-elevated"
                >
                  <span className="flex-1">{item.label}</span>
                  {item.key === lang && <span className="text-accent">✓</span>}
                </button>
              ))}
            </div>
          )}
        </div>

        <Link
          to="/#download"
          className="hidden items-center gap-1.5 rounded-lg bg-action px-3.5 py-2 text-[13px] font-medium text-white transition hover:bg-accent-deep xl:flex"
        >
          <Download size={13} />
          {t("navDownload")}
        </Link>

        <a
          href="https://github.com/leoz86/repo-otter"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-line px-2.5 text-[13px] font-medium text-muted transition hover:border-line-strong hover:text-ink"
        >
          <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.65 7.65 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
          </svg>
          <span className="hidden sm:inline">GitHub</span>
        </a>

        <button
          onClick={() => setOpen((value) => !value)}
          aria-label={t("navMenu")}
          aria-expanded={open}
          className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition hover:text-ink xl:hidden"
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {open && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-canvas/95 px-5 pb-5 backdrop-blur-xl xl:hidden">
          <nav className="grid gap-1">
            {LINKS.map((link) =>
              link.href.startsWith("/") ? (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-2 py-2 text-[14px] text-muted transition hover:bg-elevated hover:text-ink"
                >
                  {t(link.key)}
                </Link>
              ) : (
                <Link
                  key={link.href}
                  to={`/${link.href}`}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-2 py-2 text-[14px] text-muted transition hover:bg-elevated hover:text-ink"
                >
                  {t(link.key)}
                </Link>
              ),
            )}
          </nav>
          <Link
            to="/#download"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-action px-3.5 py-2.5 text-[14px] font-medium text-white"
          >
            <Download size={14} />
            {t("navDownload")}
          </Link>
        </div>
      )}
    </header>
  );
}
