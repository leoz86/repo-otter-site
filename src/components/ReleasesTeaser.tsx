import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { useI18n } from "../i18n";
import { useVersions } from "../lib/versions";

/** ReleasesTeaser is the short version of the release history that stays
 *  on the home page: the newest release and a way to the whole record. */
export function ReleasesTeaser() {
  const { t } = useI18n();
  const record = useVersions();
  const latest = record?.releases?.[0];

  return (
    <section id="releases" className="py-16 sm:py-20">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <div className="rounded-2xl border border-line bg-panel px-5 py-4">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
                {t("releasesEyebrow")}
              </span>
              {latest && (
                <span className="text-[13px] font-medium">v{latest.version}</span>
              )}
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[13px] leading-6 text-muted">
                {latest ? t("releasesTeaserText") : t("releasesSource")}
              </p>
              <Link
                to="/releases"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent transition hover:text-ink"
              >
                {t("releasesViewAll")}
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
