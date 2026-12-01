import { useEffect, useState } from "react";

/** RECORD is where the record of the versions is published. The app reads
 *  the same file when it looks for a newer version. */
export const RECORD = "https://static.repootter.dev/versions.json";

/** One published version. The notes are written in several languages, and
 *  all of them are shown. */
export interface Release {
  version: string;
  date: string;
  notes: Record<string, string[]>;
}

/** NOTE_LANGUAGES are the languages the notes are written in, and the
 *  order they are shown in. Chinese and English for now. */
export const NOTE_LANGUAGES: { key: string; label: string }[] = [
  { key: "zh-CN", label: "中文" },
  { key: "en-US", label: "English" },
];

/** The record of the versions. */
export interface VersionRecord {
  latest: string;
  releases: Release[];
}

/** useVersions reads the record of the versions from the website. It is
 *  null until the record has arrived. */
export function useVersions(): VersionRecord | null {
  const [record, setRecord] = useState<VersionRecord | null>(null);

  useEffect(() => {
    let alive = true;
    // The record changes with every release, so the browser must not keep
    // an old copy of it: the answer is fetched fresh every time.
    fetch(RECORD, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: VersionRecord | null) => {
        if (alive && data?.releases?.length) setRecord(data);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  return record;
}
