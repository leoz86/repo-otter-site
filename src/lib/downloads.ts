export const FALLBACK_VERSION = "0.2.1-beta";
export const RELEASE_BASE_URL = "https://releases.repootter.dev";
export const STATIC_BASE_URL = "https://static.repootter.dev";
export const MD5SUMS_URL = `${RELEASE_BASE_URL}/MD5SUMS`;
export const SHA256SUMS_URL = `${RELEASE_BASE_URL}/SHA256SUMS`;

export type OsKey = "mac-arm" | "mac-intel" | "win" | "linux";
export type PlatformTab = "mac" | "win" | "linux";
export type ArtifactKey =
  | "mac-arm"
  | "mac-intel"
  | "win-x64"
  | "win-arm64"
  | "linux-x64"
  | "linux-arm64";

export interface ReleaseArtifact {
  file: string;
  size: string;
  bytes?: number;
  md5?: string;
  sha256?: string;
}

export interface ReleaseManifest {
  version: string;
  date?: string;
  files: Partial<Record<ArtifactKey, ReleaseArtifact>>;
}

export interface OsDownloadItem {
  key: OsKey;
  artifactKey: ArtifactKey;
  label: string;
  zhTitle: string;
  enTitle: string;
  size: string;
  url: string;
  md5: string;
  verifyHintZh: string;
  verifyHintEn: string;
}

export interface PlatformBuildCard {
  artifactKey: ArtifactKey;
  titleZh: string;
  titleEn: string;
  archTag: string;
  size: string;
  url: string;
  md5: string;
  recommended?: boolean;
  verifyCmd: string;
}

const DEFAULT_SIZES: Record<ArtifactKey, string> = {
  "mac-arm": "9.8 MB",
  "mac-intel": "10.9 MB",
  "win-x64": "8.5 MB",
  "win-arm64": "7.7 MB",
  "linux-x64": "10.9 MB",
  "linux-arm64": "10.2 MB",
};

export function formatVersionDisplay(version: string): string {
  return version.replace(/-beta$/, " beta");
}

export function artifactFileName(version: string, key: ArtifactKey): string {
  switch (key) {
    case "mac-arm":
      return `repo-otter-${version}-arm64.dmg`;
    case "mac-intel":
      return `repo-otter-${version}-amd64.dmg`;
    case "win-x64":
      return `repo-otter-setup-${version}-amd64.exe`;
    case "win-arm64":
      return `repo-otter-setup-${version}-arm64.exe`;
    case "linux-x64":
      return `repo-otter-${version}-linux-amd64.tar.gz`;
    case "linux-arm64":
      return `repo-otter-${version}-linux-arm64.tar.gz`;
  }
}

export function resolveArtifact(
  version: string,
  key: ArtifactKey,
  manifest: ReleaseManifest | null,
  md5ByFile: Record<string, string>,
): { url: string; size: string; md5: string } {
  const fromManifest = manifest?.files?.[key];
  const file = fromManifest?.file || artifactFileName(version, key);
  const size = fromManifest?.size || DEFAULT_SIZES[key];
  const md5 = fromManifest?.md5 || md5ByFile[file] || "";
  return {
    url: `${RELEASE_BASE_URL}/${file}`,
    size,
    md5,
  };
}

export function buildOsConfigs(
  version: string,
  manifest: ReleaseManifest | null,
  md5ByFile: Record<string, string>,
): Record<OsKey, OsDownloadItem> {
  const macArm = resolveArtifact(version, "mac-arm", manifest, md5ByFile);
  const macIntel = resolveArtifact(version, "mac-intel", manifest, md5ByFile);
  const win = resolveArtifact(version, "win-x64", manifest, md5ByFile);
  const linux = resolveArtifact(version, "linux-x64", manifest, md5ByFile);

  return {
    "mac-arm": {
      key: "mac-arm",
      artifactKey: "mac-arm",
      label: "macOS (Apple Silicon)",
      zhTitle: "macOS (Apple Silicon)",
      enTitle: "macOS (Apple Silicon)",
      ...macArm,
      verifyHintZh: "终端执行 md5 <已下载安装包> 核对一致",
      verifyHintEn: "Run `md5 <installer>` in Terminal to verify",
    },
    "mac-intel": {
      key: "mac-intel",
      artifactKey: "mac-intel",
      label: "macOS (Intel)",
      zhTitle: "macOS (Intel)",
      enTitle: "macOS (Intel)",
      ...macIntel,
      verifyHintZh: "终端执行 md5 <已下载安装包> 核对一致",
      verifyHintEn: "Run `md5 <installer>` in Terminal to verify",
    },
    win: {
      key: "win",
      artifactKey: "win-x64",
      label: "Windows",
      zhTitle: "Windows (x64)",
      enTitle: "Windows (x64)",
      ...win,
      verifyHintZh: "命令提示符执行 certutil -hashfile <安装包> MD5 核对",
      verifyHintEn: "Run `certutil -hashfile <installer> MD5` to verify",
    },
    linux: {
      key: "linux",
      artifactKey: "linux-x64",
      label: "Linux",
      zhTitle: "Linux (x64)",
      enTitle: "Linux (x64)",
      ...linux,
      verifyHintZh: "终端执行 md5sum <已下载安装包> 核对一致",
      verifyHintEn: "Run `md5sum <installer>` in terminal to verify",
    },
  };
}

export function buildPlatformCards(
  version: string,
  manifest: ReleaseManifest | null,
  md5ByFile: Record<string, string>,
): Record<PlatformTab, PlatformBuildCard[]> {
  const r = (k: ArtifactKey) => resolveArtifact(version, k, manifest, md5ByFile);
  return {
    mac: [
      {
        artifactKey: "mac-arm",
        titleZh: "Apple Silicon (M1–M4)",
        titleEn: "Apple Silicon (M1–M4)",
        archTag: "DMG · arm64",
        recommended: true,
        verifyCmd: "md5",
        ...r("mac-arm"),
      },
      {
        artifactKey: "mac-intel",
        titleZh: "Intel x64",
        titleEn: "Intel x64",
        archTag: "DMG · x86_64",
        verifyCmd: "md5",
        ...r("mac-intel"),
      },
    ],
    win: [
      {
        artifactKey: "win-x64",
        titleZh: "Windows x64",
        titleEn: "Windows x64",
        archTag: "EXE · x64",
        recommended: true,
        verifyCmd: "certutil -hashfile <file> MD5",
        ...r("win-x64"),
      },
      {
        artifactKey: "win-arm64",
        titleZh: "Windows ARM64",
        titleEn: "Windows ARM64",
        archTag: "EXE · arm64",
        verifyCmd: "certutil -hashfile <file> MD5",
        ...r("win-arm64"),
      },
    ],
    linux: [
      {
        artifactKey: "linux-x64",
        titleZh: "Linux x64",
        titleEn: "Linux x64",
        archTag: "tar.gz · x86_64",
        recommended: true,
        verifyCmd: "md5sum",
        ...r("linux-x64"),
      },
      {
        artifactKey: "linux-arm64",
        titleZh: "Linux ARM64",
        titleEn: "Linux ARM64",
        archTag: "tar.gz · arm64",
        verifyCmd: "md5sum",
        ...r("linux-arm64"),
      },
    ],
  };
}

export function parseChecksumText(text: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    const match = trimmed.match(/^([a-fA-F0-9]{32,64})\s+\*?(.+)$/);
    if (match) {
      out[match[2]!.trim()] = match[1]!.toLowerCase();
    }
  }
  return out;
}

export function detectOS(): OsKey {
  if (typeof navigator === "undefined") return "mac-arm";
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("win")) return "win";
  if (ua.includes("linux") && !ua.includes("android")) return "linux";
  return "mac-arm";
}
