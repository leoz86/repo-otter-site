export const APP_VERSION = "0.1.7-beta";
export const APP_VERSION_DISPLAY = "0.1.7 beta";
export const RELEASE_BASE_URL = "https://releases.repootter.dev";

export type OsKey = "mac-arm" | "mac-intel" | "win" | "linux";
export type PlatformTab = "mac" | "win" | "linux";

export interface OsConfig {
  key: OsKey;
  label: string;
  zhLabel: string;
  enLabel: string;
  file: string;
  size: string;
  url: string;
}

export const OS_CONFIGS: Record<OsKey, OsConfig> = {
  "mac-arm": {
    key: "mac-arm",
    label: "macOS (Apple Silicon)",
    zhLabel: `下载 repo-otter-${APP_VERSION}-arm64.dmg · 9.8 MB`,
    enLabel: `Download repo-otter-${APP_VERSION}-arm64.dmg · 9.8 MB`,
    file: `repo-otter-${APP_VERSION}-arm64.dmg`,
    size: "9.8 MB",
    url: `${RELEASE_BASE_URL}/repo-otter-${APP_VERSION}-arm64.dmg`,
  },
  "mac-intel": {
    key: "mac-intel",
    label: "macOS (Intel)",
    zhLabel: `下载 repo-otter-${APP_VERSION}-amd64.dmg · 10.9 MB`,
    enLabel: `Download repo-otter-${APP_VERSION}-amd64.dmg · 10.9 MB`,
    file: `repo-otter-${APP_VERSION}-amd64.dmg`,
    size: "10.9 MB",
    url: `${RELEASE_BASE_URL}/repo-otter-${APP_VERSION}-amd64.dmg`,
  },
  win: {
    key: "win",
    label: "Windows",
    zhLabel: `下载 repo-otter-setup-${APP_VERSION}-amd64.exe · 8.5 MB`,
    enLabel: `Download repo-otter-setup-${APP_VERSION}-amd64.exe · 8.5 MB`,
    file: `repo-otter-setup-${APP_VERSION}-amd64.exe`,
    size: "8.5 MB",
    url: `${RELEASE_BASE_URL}/repo-otter-setup-${APP_VERSION}-amd64.exe`,
  },
  linux: {
    key: "linux",
    label: "Linux",
    zhLabel: `下载 repo-otter-${APP_VERSION}-linux-amd64.tar.gz · 10.9 MB`,
    enLabel: `Download repo-otter-${APP_VERSION}-linux-amd64.tar.gz · 10.9 MB`,
    file: `repo-otter-${APP_VERSION}-linux-amd64.tar.gz`,
    size: "10.9 MB",
    url: `${RELEASE_BASE_URL}/repo-otter-${APP_VERSION}-linux-amd64.tar.gz`,
  },
};

export interface PlatformBuildCard {
  titleZh: string;
  titleEn: string;
  file: string;
  size: string;
  url: string;
  recommended?: boolean;
}

export const PLATFORM_BUILDS: Record<PlatformTab, PlatformBuildCard[]> = {
  mac: [
    {
      titleZh: "Apple Silicon (M1–M4)",
      titleEn: "Apple Silicon (M1–M4)",
      file: `repo-otter-${APP_VERSION}-arm64.dmg`,
      size: "9.8 MB",
      url: `${RELEASE_BASE_URL}/repo-otter-${APP_VERSION}-arm64.dmg`,
      recommended: true,
    },
    {
      titleZh: "Intel x64",
      titleEn: "Intel x64",
      file: `repo-otter-${APP_VERSION}-amd64.dmg`,
      size: "10.9 MB",
      url: `${RELEASE_BASE_URL}/repo-otter-${APP_VERSION}-amd64.dmg`,
    },
  ],
  win: [
    {
      titleZh: "Windows x64 安装包",
      titleEn: "Windows x64 Installer",
      file: `repo-otter-setup-${APP_VERSION}-amd64.exe`,
      size: "8.5 MB",
      url: `${RELEASE_BASE_URL}/repo-otter-setup-${APP_VERSION}-amd64.exe`,
      recommended: true,
    },
    {
      titleZh: "Windows ARM64 安装包",
      titleEn: "Windows ARM64 Installer",
      file: `repo-otter-setup-${APP_VERSION}-arm64.exe`,
      size: "7.7 MB",
      url: `${RELEASE_BASE_URL}/repo-otter-setup-${APP_VERSION}-arm64.exe`,
    },
  ],
  linux: [
    {
      titleZh: "Linux x64 (.tar.gz)",
      titleEn: "Linux x64 (.tar.gz)",
      file: `repo-otter-${APP_VERSION}-linux-amd64.tar.gz`,
      size: "10.9 MB",
      url: `${RELEASE_BASE_URL}/repo-otter-${APP_VERSION}-linux-amd64.tar.gz`,
      recommended: true,
    },
    {
      titleZh: "Linux ARM64 (.tar.gz)",
      titleEn: "Linux ARM64 (.tar.gz)",
      file: `repo-otter-${APP_VERSION}-linux-arm64.tar.gz`,
      size: "10.2 MB",
      url: `${RELEASE_BASE_URL}/repo-otter-${APP_VERSION}-linux-arm64.tar.gz`,
    },
  ],
};

export function detectOS(): OsKey {
  if (typeof navigator === "undefined") return "mac-arm";
  const ua = navigator.userAgent.toLowerCase();
  if (ua.includes("win")) return "win";
  if (ua.includes("linux") && !ua.includes("android")) return "linux";
  return "mac-arm";
}
