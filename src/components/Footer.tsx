import { useI18n } from "../i18n";
import type { MessageKey } from "../lib/i18n";

const OPEN_SOURCE: { name: string; what: MessageKey }[] = [
  { name: "mygo", what: "ossMygo" },
  { name: "go-git", what: "ossGoGit" },
  { name: "go-enry", what: "ossGoEnry" },
  { name: "React · Vite", what: "ossReactVite" },
  { name: "d3-hierarchy", what: "ossD3" },
  { name: "Material Icon Theme", what: "ossMaterial" },
  { name: "simple-icons", what: "ossSimpleIcons" },
  { name: "marked · DOMPurify", what: "ossMarked" },
];

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-line bg-panel">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <img src="/images/icon-small.png" alt="" className="h-8 w-8 rounded-[9px]" />
              <span className="text-[15px] font-semibold tracking-tight">{t("brand")}</span>
            </div>
            <p className="mt-4 max-w-sm text-[13px] leading-6 text-muted">{t("footerDesc")}</p>
            <p className="mt-6 text-[12px] text-faint">{t("footerLicense")}</p>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold tracking-wider text-faint uppercase">
              {t("footerOssTitle")}
            </h3>
            <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {OPEN_SOURCE.map((item) => (
                <li key={item.name} className="text-[13px]">
                  <span className="text-ink">{item.name}</span>
                  <span className="text-faint"> · {t(item.what)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[12px] leading-6 text-faint">{t("footerOssNote")}</p>
          </div>
        </div>

        <div className="mt-10 border-t border-line pt-5">
          <a
            href="https://github.com/leoz86/repo-otter"
            className="text-[13px] text-muted underline underline-offset-4 transition hover:text-accent"
          >
            GitHub · leoz86/repo-otter
          </a>
        </div>
      </div>
    </footer>
  );
}
