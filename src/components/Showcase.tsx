import type { ReactNode } from "react";
import { Reveal } from "./Reveal";
import { useI18n } from "../i18n";
import type { MessageKey } from "../lib/i18n";

interface Props {
  id?: string;
  /** eyebrow is the small label above the title. */
  eyebrow: MessageKey;
  /** title is the headline, one line per entry. */
  title: [MessageKey, MessageKey];
  text: MessageKey;
  /** Optional details supporting the section. */
  points?: { title: MessageKey; text: MessageKey }[];
  image: string;
  alt: MessageKey;
  /** flip puts the image on the left. */
  flip?: boolean;
  /** extra is shown under the text. */
  extra?: ReactNode;
}

export function Showcase({ id, eyebrow, title, text, points, image, alt, flip, extra }: Props) {
  const { t } = useI18n();

  return (
    <section id={id} className="showcase py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div
          className={`grid items-center gap-12 lg:grid-cols-2 ${
            flip ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          <Reveal>
            <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
              {t(eyebrow)}
            </span>
            <h2 className="display mt-3 text-[30px] font-semibold sm:text-[38px]">
              {t(title[0])}
              <br />
              {t(title[1])}
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-muted">{t(text)}</p>
            {points && (
              <dl className="mt-8 space-y-5">
                {points.map((point) => (
                  <div key={point.title}>
                    <dt className="text-[14px] font-semibold">{t(point.title)}</dt>
                    <dd className="mt-1 text-[13.5px] leading-6 text-muted">{t(point.text)}</dd>
                  </div>
                ))}
              </dl>
            )}
            {extra}
          </Reveal>

          <Reveal delay={100} className="showcase-frame">
            <img src={image} alt={t(alt)} className="shot w-full" loading="lazy" width={1200} height={768} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
