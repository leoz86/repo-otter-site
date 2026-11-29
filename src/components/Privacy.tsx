import { Check } from "lucide-react";
import { Reveal } from "./Reveal";
import { useI18n } from "../i18n";
import type { MessageKey } from "../lib/i18n";

const ITEMS: { title: MessageKey; text: MessageKey }[] = [
  { title: "privacyItem1t", text: "privacyItem1d" },
  { title: "privacyItem2t", text: "privacyItem2d" },
  { title: "privacyItem3t", text: "privacyItem3d" },
  { title: "privacyItem4t", text: "privacyItem4d" },
];

export function Privacy() {
  const { t } = useI18n();

  return (
    <section id="privacy" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="rounded-3xl border border-line bg-panel p-8 sm:p-12">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
                {t("privacyEyebrow")}
              </span>
              <h2 className="display mt-3 text-[30px] font-semibold sm:text-[38px]">
                {t("privacyTitle1")}
                <br />
                {t("privacyTitle2")}
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-muted">{t("privacyText")}</p>
              <div className="mt-8 inline-flex items-center gap-2 rounded-xl border border-line bg-canvas px-4 py-3">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-500/12 text-emerald-600">
                  <Check size={15} />
                </span>
                <span className="text-[13px] text-muted">{t("privacyBadge")}</span>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <ul className="grid gap-4 sm:grid-cols-2">
                {ITEMS.map((item) => (
                  <li key={item.title} className="rounded-2xl border border-line bg-canvas p-5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-soft text-accent">
                      <Check size={15} />
                    </span>
                    <h3 className="mt-4 text-[14px] font-semibold">{t(item.title)}</h3>
                    <p className="mt-1.5 text-[13px] leading-6 text-muted">{t(item.text)}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
