import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

interface Props {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  text: string;
  points: { title: string; text: string }[];
  image: string;
  alt: string;
  /** flip puts the image on the left. */
  flip?: boolean;
  /** extra is shown under the text. */
  extra?: ReactNode;
}

export function Showcase({ id, eyebrow, title, text, points, image, alt, flip, extra }: Props) {
  return (
    <section id={id} className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div
          className={`grid items-center gap-12 lg:grid-cols-2 ${
            flip ? "lg:[&>*:first-child]:order-2" : ""
          }`}
        >
          <Reveal>
            <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
              {eyebrow}
            </span>
            <h2 className="display mt-3 text-[30px] font-semibold sm:text-[38px]">{title}</h2>
            <p className="mt-4 text-[15px] leading-7 text-muted">{text}</p>
            <dl className="mt-8 space-y-5">
              {points.map((point) => (
                <div key={point.title}>
                  <dt className="text-[14px] font-semibold">{point.title}</dt>
                  <dd className="mt-1 text-[13.5px] leading-6 text-muted">{point.text}</dd>
                </div>
              ))}
            </dl>
            {extra}
          </Reveal>

          <Reveal delay={100}>
            <img src={image} alt={alt} className="shot w-full" loading="lazy" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
