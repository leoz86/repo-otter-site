import { useCallback, useEffect, useState } from "react";

/** RECORD is where the record of the versions is published. The app reads
 *  the same file when it looks for a newer version. */
export const RECORD = "https://static.repootter.dev/versions.json";

/** Local Vite dev/preview proxy path to avoid CORS issues on localhost. */
const LOCAL_PROXY = "/_versions.json";

/** One published version. The notes are written in several languages. */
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

export interface VersionsState {
  record: VersionRecord | null;
  loading: boolean;
  error: boolean;
  reload: () => void;
}

function isLocalHost(): boolean {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" || host === "[::1]";
}

async function fetchJson(url: string): Promise<VersionRecord | null> {
  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) return null;
  const contentType = res.headers.get("content-type") ?? "";
  if (!contentType.includes("json")) return null;
  const data = (await res.json()) as VersionRecord | null;
  return data?.releases?.length ? data : null;
}

/** useVersions reads the record of the versions from the remote endpoint. */
export function useVersions(): VersionsState {
  const [record, setRecord] = useState<VersionRecord | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const reload = useCallback(() => {
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(false);

    const load = async () => {
      const urls = isLocalHost() ? [LOCAL_PROXY, RECORD] : [RECORD];
      for (const url of urls) {
        try {
          const data = await fetchJson(url);
          if (data) {
            if (alive) {
              setRecord(data);
              setLoading(false);
            }
            return;
          }
        } catch {
          // Try next endpoint if available.
        }
      }
      if (alive) {
        setError(true);
        setLoading(false);
      }
    };

    void load();
    return () => {
      alive = false;
    };
  }, [attempt]);

  return { record, loading, error, reload };
}
