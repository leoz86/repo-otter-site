import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  FALLBACK_VERSION,
  STATIC_BASE_URL,
  formatVersionDisplay,
  parseChecksumText,
  type ReleaseManifest,
} from "./downloads";
import { RECORD, type VersionRecord } from "./versions";

const RELEASE_URL = `${STATIC_BASE_URL}/release.json`;
const MD5_URL = `${STATIC_BASE_URL}/MD5SUMS`;

function isLocalHost(): boolean {
  if (typeof window === "undefined") return false;
  const host = window.location.hostname;
  return host === "localhost" || host === "127.0.0.1" || host === "[::1]";
}

async function fetchJson<T>(urls: string[]): Promise<T | null> {
  for (const url of urls) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) continue;
      const ct = res.headers.get("content-type") ?? "";
      if (!ct.includes("json")) continue;
      return (await res.json()) as T;
    } catch {
      // try next url
    }
  }
  return null;
}

async function fetchText(urls: string[]): Promise<string | null> {
  for (const url of urls) {
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) continue;
      const text = await res.text();
      if (text.trim()) return text;
    } catch {
      // try next url
    }
  }
  return null;
}

export interface ReleaseContextValue {
  version: string;
  versionDisplay: string;
  record: VersionRecord | null;
  manifest: ReleaseManifest | null;
  md5ByFile: Record<string, string>;
  loading: boolean;
  error: boolean;
  reload: () => void;
}

const ReleaseContext = createContext<ReleaseContextValue | null>(null);

export function ReleaseProvider({ children }: { children: ReactNode }) {
  const [record, setRecord] = useState<VersionRecord | null>(null);
  const [manifest, setManifest] = useState<ReleaseManifest | null>(null);
  const [md5ByFile, setMd5ByFile] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  const reload = useCallback(() => setAttempt((n) => n + 1), []);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(false);

    const local = isLocalHost();
    const versionUrls = local ? ["/_versions.json", RECORD] : [RECORD];
    const manifestUrls = local ? ["/_release.json", RELEASE_URL] : [RELEASE_URL];
    const md5Urls = local ? ["/_MD5SUMS", MD5_URL] : [MD5_URL];

    void (async () => {
      const [verData, manData, md5Text] = await Promise.all([
        fetchJson<VersionRecord>(versionUrls),
        fetchJson<ReleaseManifest>(manifestUrls),
        fetchText(md5Urls),
      ]);
      if (!alive) return;
      if (verData?.releases?.length) {
        setRecord(verData);
      } else {
        setError(true);
      }
      if (manData?.version) {
        setManifest(manData);
      }
      if (md5Text) {
        setMd5ByFile(parseChecksumText(md5Text));
      }
      setLoading(false);
    })();

    return () => {
      alive = false;
    };
  }, [attempt]);

  const version = manifest?.version || record?.latest || FALLBACK_VERSION;
  const versionDisplay = formatVersionDisplay(version);

  const value = useMemo<ReleaseContextValue>(
    () => ({
      version,
      versionDisplay,
      record,
      manifest,
      md5ByFile,
      loading,
      error,
      reload,
    }),
    [version, versionDisplay, record, manifest, md5ByFile, loading, error, reload],
  );

  return <ReleaseContext.Provider value={value}>{children}</ReleaseContext.Provider>;
}

export function useRelease(): ReleaseContextValue {
  const ctx = useContext(ReleaseContext);
  if (!ctx) throw new Error("useRelease must be used within ReleaseProvider");
  return ctx;
}
