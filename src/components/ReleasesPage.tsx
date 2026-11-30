import { Link } from "react-router-dom";
import { Tag } from "lucide-react";
import { Reveal } from "./Reveal";
import { useI18n } from "../i18n";
import { NOTE_LANGUAGES, RECORD, useVersions } from "../lib/versions";

/** ReleasesPage is the page of the release history. It has a path of its
 *  own, so that the home page does not have to carry the whole record. */
export function ReleasesPage() {
  const { t, lang } = useI18n();
  const record = useVersions();

  return (
    <main className="pt-28 pb-24 sm:pt-32">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
            {t("releasesEyebrow")}
          </span>
          <h1 className="display mt-3 text-[30px] font-semibold sm:text-[38px]">
            {t("releasesTitle")}
          </h1>
          <p className="mt-4 text-[14px] leading-7 text-muted">{t("releasesPageText")}</p>
        </Reveal>

        {record ? (
          <Reveal delay={80}>
            <div className="mt-10 space-y-3">
              {record.releases.map((release) => (
                <div
                  key={release.version}
                  className="rounded-2xl border border-line bg-panel px-5 py-4"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <Tag size={13} className="text-accent" />
                    <span className="text-[14px] font-medium">v{release.version}</span>
                    {release.version === record.latest && (
                      <span className="rounded-md bg-accent-soft px-1.5 py-0.5 text-[10px] text-accent">
                        {t("releasesLatest")}
                      </span>
                    )}
                    {release.date && (
                      <span className="text-[11px] text-faint">
                        {new Date(release.date).toLocaleDateString(
                          lang === "en-US" ? "en-US" : "zh-CN",
                        )}
                      </span>
                    )}
                  </div>
                  {NOTE_LANGUAGES.map((noteLang) => {
                    const notes = release.notes?.[noteLang.key] ?? [];
                    if (notes.length === 0) return null;
                    return (
                      <div key={noteLang.key} className="mt-2">
                        <div className="text-[11px] text-faint">{noteLang.label}</div>
                        <ul className="space-y-1">
                          {notes.map((note) => (
                            <li key={note} className="text-[13px] leading-6 text-muted">
                              · {note}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </Reveal>
        ) : (
          <a className="mt-4 inline-block text-sm text-accent underline" href={RECORD}>
            {t("releasesSource")}
          </a>
        )}

        <Reveal delay={120}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              to="/"
              className="rounded-lg bg-action px-4 py-2.5 text-[13px] font-medium text-white transition hover:bg-accent-deep"
            >
              {t("releasesBackHome")}
            </Link>
            <a
              href={RECORD}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] text-muted underline underline-offset-4 transition hover:text-accent"
            >
              {t("releasesSource")}
            </a>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
