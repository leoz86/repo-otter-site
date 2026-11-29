import { Download, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";
import { useI18n } from "../i18n";

export function Hero() {
  const { t } = useI18n();

  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36">
      {/* 背景：一点点光晕，让首屏不空。 */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px]"
        style={{
          background:
            "radial-gradient(900px 380px at 50% -60px, rgb(79 70 229 / 0.16), transparent 70%), radial-gradient(600px 300px at 85% 60px, rgb(14 165 233 / 0.10), transparent 70%)",
        }}
      />
      <div className="grain pointer-events-none absolute inset-0 -z-10 opacity-60" />

      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel px-3 py-1 text-[12px] text-muted">
              <Sparkles size={12} className="text-accent" />
              {t("heroBadge")}
            </span>

            <h1 className="display mt-6 text-[40px] font-semibold sm:text-[58px]">
              {t("heroTitle1")}
              <br />
              {t("heroTitle2")}
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-[16px] leading-7 text-muted">
              {t("heroText")}
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#download"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-[15px] font-medium text-white shadow-lg shadow-accent/20 transition hover:bg-accent-deep sm:w-auto"
              >
                <Download size={16} />
                {t("heroCta1")}
              </a>
              <a
                href="#features"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-line-strong bg-panel px-6 py-3 text-[15px] font-medium transition hover:border-accent hover:text-accent sm:w-auto"
              >
                {t("heroCta2")}
              </a>
            </div>

            <p className="mt-4 text-[12px] text-faint">{t("heroMeta")}</p>
          </div>
        </Reveal>

        <Reveal delay={120} className="mt-14">
          <div className="relative">
            <div
              className="pointer-events-none absolute inset-x-8 -bottom-6 -z-10 h-40 rounded-full opacity-60 blur-3xl"
              style={{ background: "rgb(79 70 229 / 0.22)" }}
            />
            <img
              src="https://static.repootter.dev/images/app-list-v4.webp"
              alt=""
              className="shot mx-auto w-full"
              width={1600}
              height={1000}
            />
          </div>
        </Reveal>

        <Reveal delay={200}>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
            {(
              [
                { k: "heroStat1k", v: "heroStat1v" },
                { k: "heroStat2k", v: "heroStat2v" },
                { k: "heroStat3k", v: "heroStat3v" },
                { k: "heroStat4k", v: "heroStat4v" },
              ] as const
            ).map((item) => (
              <div key={item.k} className="bg-panel px-5 py-6 text-center">
                <dt className="display text-[26px] font-semibold text-accent">{t(item.k)}</dt>
                <dd className="mt-1.5 text-[13px] text-muted">{t(item.v)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={260}>
          <p className="mt-6 text-center text-[12px] text-faint">{t("heroFoot")}</p>
        </Reveal>
      </div>
    </section>
  );
}
