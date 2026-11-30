import { ArrowDown, Download, Terminal } from "lucide-react";
import { HeroPreview } from "./HeroPreview";
import { Reveal } from "./Reveal";
import { useI18n } from "../i18n";

export function Hero() {
  const { t } = useI18n();

  return (
    <section id="top" className="hero relative isolate overflow-hidden pt-28 pb-12 sm:pt-36">
      <div className="hero-backdrop" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent-soft px-3 py-1.5 font-mono text-[11px] text-accent sm:text-xs">
              <Terminal size={13} aria-hidden="true" />
              {t("heroBadge")}
            </span>

            <h1 className="display mt-6 text-[clamp(2.4rem,6vw,5.25rem)] font-semibold">
              {t("heroTitle1")}
              <br />
              <span className="hero-gradient">{t("heroTitle2")}</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-[16px] leading-7 text-muted">
              {t("heroText")}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#download"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-action px-6 py-3 text-[15px] font-medium text-white shadow-lg shadow-accent/25 transition hover:bg-accent-deep sm:w-auto"
              >
                <Download size={16} />
                {t("heroCta1")}
              </a>
              <a
                href="#interface"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-line-strong bg-panel px-6 py-3 text-[15px] font-medium transition hover:border-accent hover:text-accent sm:w-auto"
              >
                {t("heroCta2")}
                <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>

            <p className="mt-4 text-[12px] text-faint">{t("heroMeta")}</p>
          </div>
        </Reveal>

        <div id="interface" className="mt-12 sm:mt-16">
          <HeroPreview />
        </div>
      </div>
    </section>
  );
}
