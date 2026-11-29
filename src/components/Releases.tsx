import { useEffect, useState } from "react";
import { Tag } from "lucide-react";
import { Reveal } from "./Reveal";
import { useI18n } from "../i18n";

/** RECORD is where the record of the versions is published. The app reads
 *  the same file when it looks for a newer version. */
const RECORD = "https://static.repootter.dev/versions.json";

/** One published version. */
interface Release {
  version: string;
  date: string;
  notes: string[];
}

/** The record of the versions. */
interface Record {
  latest: string;
  releases: Release[];
}

/** Releases tells what came out, and when. */
export function Releases() {
  const { t, lang } = useI18n();
  const [record, setRecord] = useState<Record | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(RECORD)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: Record | null) => {
        if (alive && data?.releases?.length) setRecord(data);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  if (!record) return null;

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
                {release.notes.length > 0 && (
                  <ul className="mt-2 space-y-1">
                    {release.notes.map((note) => (
                      <li key={note} className="text-[13px] leading-6 text-muted">
                        · {note}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
