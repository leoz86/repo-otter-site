import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";
import { useI18n } from "../i18n";
import type { MessageKey } from "../lib/i18n";

const ITEMS: { q: MessageKey; a: MessageKey }[] = [
  { q: "faq1q", a: "faq1a" },
  { q: "faq2q", a: "faq2a" },
  { q: "faq3q", a: "faq3a" },
  { q: "faq4q", a: "faq4a" },
  { q: "faq5q", a: "faq5a" },
  { q: "faq6q", a: "faq6a" },
  { q: "faq7q", a: "faq7a" },
  { q: "faq8q", a: "faq8a" },
];

export function Faq() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
            FAQ
          </span>
          <h2 className="display mt-3 text-[30px] font-semibold sm:text-[38px]">{t("faqTitle")}</h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel">
            {ITEMS.map((item, index) => {
              const shown = open === index;
              return (
                <div key={item.q}>
                  <button
                    onClick={() => setOpen(shown ? null : index)}
                    aria-expanded={shown}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-canvas"
                  >
                    <span className="flex-1 text-[15px] font-medium">{t(item.q)}</span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-faint transition ${shown ? "rotate-180" : ""}`}
                    />
                  </button>
                  {shown && (
                    <p className="px-5 pb-5 text-[13.5px] leading-7 text-muted">{t(item.a)}</p>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
