import { useEffect, useRef, useState } from "react";
import { Download, Globe, Menu, X } from "lucide-react";
import { LANGUAGES, type MessageKey } from "../lib/i18n";
import { useI18n } from "../i18n";

const LINKS: { href: string; key: MessageKey }[] = [
  { href: "#features", key: "navFeatures" },
  { href: "#interface", key: "navInterface" },
  { href: "#space", key: "navSpace" },
  { href: "#reclaim", key: "navReclaim" },
  { href: "#cleanup", key: "navCleanup" },
  { href: "#rules", key: "navRules" },
  { href: "#editors", key: "navEditors" },
  { href: "#privacy", key: "navPrivacy" },
  { href: "#releases", key: "navReleases" },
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
      className={`fixed inset-x-0 top-0 z-50 transition ${
        solid ? "border-b border-line bg-canvas/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
        <a href="#top" className="flex items-center gap-2.5">
          <img src="https://static.repootter.dev/images/icon-small.png" alt="" className="h-8 w-8 rounded-[9px]" />
          <span className="text-[15px] font-semibold tracking-tight">{t("brand")}</span>
        </a>

        <nav className="ml-auto hidden items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] text-muted transition hover:text-ink"
            >
              {t(link.key)}
            </a>
          ))}
        </nav>

        <div ref={languageBox} className="relative">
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

        <a
          href="#download"
          className="ml-auto hidden items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-[13px] font-medium text-white transition hover:bg-accent md:ml-0 md:flex"
        >
          <Download size={13} />
          {t("navDownload")}
        </a>

        <button
          onClick={() => setOpen((value) => !value)}
          aria-label={t("navMenu")}
          className="grid h-9 w-9 place-items-center rounded-lg border border-line text-muted transition hover:text-ink md:hidden"
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-canvas/95 px-5 pb-5 backdrop-blur-xl md:hidden">
          <nav className="grid gap-1">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-[14px] text-muted transition hover:bg-elevated hover:text-ink"
              >
                {t(link.key)}
              </a>
            ))}
          </nav>
          <a
            href="#download"
            onClick={() => setOpen(false)}
            className="mt-3 flex items-center justify-center gap-1.5 rounded-lg bg-ink px-3.5 py-2.5 text-[14px] font-medium text-white"
          >
            <Download size={14} />
            {t("navDownload")}
          </a>
        </div>
      )}
    </header>
  );
}
