import {
  Blocks,
  Boxes,
  FileCode2,
  HardDrive,
  FolderTree,
  GitBranch,
  Radar,
  Sparkles,
  Tags,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";
import { useI18n } from "../i18n";
import type { MessageKey } from "../lib/i18n";

interface Feature {
  icon: LucideIcon;
  title: MessageKey;
  text: MessageKey;
}

const FEATURES: Feature[] = [
  {
    icon: Radar,
    title: "feature1t",
    text: "feature1d",
  },
  {
    icon: Boxes,
    title: "feature2t",
    text: "feature2d",
  },
  {
    icon: FileCode2,
    title: "feature3t",
    text: "feature3d",
  },
  {
    icon: FolderTree,
    title: "feature4t",
    text: "feature4d",
  },
  {
    icon: GitBranch,
    title: "feature5t",
    text: "feature5d",
  },
  {
    icon: Sparkles,
    title: "feature6t",
    text: "feature6d",
  },
  {
    icon: HardDrive,
    title: "feature7t",
    text: "feature7d",
  },
  {
    icon: Tags,
    title: "feature8t",
    text: "feature8d",
  },
  {
    icon: Blocks,
    title: "feature9t",
    text: "feature9d",
  },
];

export function Features() {
  const { t } = useI18n();

  return (
    <section id="features" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
              {t("featuresEyebrow")}
            </span>
            <h2 className="display mt-3 text-[32px] font-semibold sm:text-[40px]">
              {t("featuresTitle")}
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-muted">{t("featuresText")}</p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 60}>
              <article className="h-full rounded-2xl border border-line bg-panel p-6 transition hover:border-line-strong hover:shadow-lg hover:shadow-ink/5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
                  <feature.icon size={19} />
                </span>
                <h3 className="mt-5 text-[16px] font-semibold">{t(feature.title)}</h3>
                <p className="mt-2.5 text-[13.5px] leading-6 text-muted">{t(feature.text)}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
