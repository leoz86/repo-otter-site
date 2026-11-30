import { useEffect, useState } from "react";
import { Tag } from "lucide-react";
import { Reveal } from "./Reveal";
import { useI18n } from "../i18n";

/** RECORD is where the record of the versions is published. The app reads
 *  the same file when it looks for a newer version. */
const RECORD = "https://static.repootter.dev/versions.json";

/** One published version. The notes are written in several languages, and
 *  all of them are shown. */
interface Release {
  version: string;
  date: string;
  notes: Record<string, string[]>;
}

/** NOTE_LANGUAGES are the languages the notes are written in, and the
 *  order they are shown in. Chinese and English for now. */
const NOTE_LANGUAGES: { key: string; label: string }[] = [
  { key: "zh-CN", label: "中文" },
  { key: "en-US", label: "English" },
];

/** The record of the versions. */
interface VersionRecord {
  latest: string;
  releases: Release[];
}

/** Releases tells what came out, and when. */
export function Releases() {
  const { t, lang } = useI18n();
  const [record, setRecord] = useState<VersionRecord | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(RECORD)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: VersionRecord | null) => {
        if (alive && data?.releases?.length) setRecord(data);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);


  return (
    <section id="releases" className="py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
            {t("releasesEyebrow")}
          </span>
          <h2 className="display mt-3 text-[30px] font-semibold sm:text-[38px]">
            {t("releasesTitle")}
          </h2>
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
                        {new Date(release.date).toLocaleDateString(lang === "en-US" ? "en-US" : "zh-CN")}
                      </span>
                    )}
                  </div>
                  {NOTE_LANGUAGES.map((lang) => {
                    const notes = release.notes?.[lang.key] ?? [];
                    if (notes.length === 0) return null;
                    return (
                      <div key={lang.key} className="mt-2">
                        <div className="text-[11px] text-faint">{lang.label}</div>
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
      </div>
    </section>
  );
}
