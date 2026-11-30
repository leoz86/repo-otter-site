import { useState } from "react";
import { Apple, Download, Monitor, Terminal } from "lucide-react";
import { Reveal } from "./Reveal";
import { useI18n } from "../i18n";
import type { MessageKey } from "../lib/i18n";

/** A file that can be downloaded. */
interface Build {
  /** name is what the file is called in the release. */
  name: string;
  /** label says which machine it is for. */
  label: string;
  /** size is how big it is, in megabytes. */
  size: string;
}

/** The platforms the app is built for. */
const PLATFORMS: {
  key: string;
  label: string;
  Icon: typeof Apple;
  hint: MessageKey;
  builds: Build[];
}[] = [
  {
    key: "macos",
    label: "macOS",
    Icon: Apple,
    hint: "downloadMacHint",
    builds: [
      {
        name: "repo-otter-0.1.2-beta-arm64.dmg",
        label: "Apple Silicon",
        size: "9.8 MB",
      },
      {
        name: "repo-otter-0.1.2-beta-amd64.dmg",
        label: "Intel",
        size: "10.6 MB",
      },
    ],
  },
  {
    key: "windows",
    label: "Windows",
    Icon: Monitor,
    hint: "downloadWindowsHint",
    builds: [
      {
        name: "repo-otter-setup-0.1.2-beta-amd64.exe",
        label: "x64",
        size: "8.3 MB",
      },
      {
        name: "repo-otter-setup-0.1.2-beta-arm64.exe",
        label: "arm64",
        size: "7.5 MB",
      },
    ],
  },
  {
    key: "linux",
    label: "Linux",
    Icon: Terminal,
    hint: "downloadLinuxHint",
    builds: [
      {
        name: "repo-otter-0.1.2-beta-linux-amd64.tar.gz",
        label: "x64",
        size: "10.6 MB",
      },
      {
        name: "repo-otter-0.1.2-beta-linux-arm64.tar.gz",
        label: "arm64",
        size: "9.9 MB",
      },
    ],
  },
];

/** RELEASE is where the files are published. */
const RELEASE = "https://releases.repootter.dev";

export function DownloadSection() {
  const { t } = useI18n();
  const [platform, setPlatform] = useState(PLATFORMS[0]!.key);
  const current = PLATFORMS.find((item) => item.key === platform) ?? PLATFORMS[0]!;

  return (
    <section id="download" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line-strong bg-panel px-6 py-12 text-center sm:px-14 sm:py-14">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  "radial-gradient(600px 240px at 50% 0%, rgb(79 70 229 / 0.55), transparent 70%)",
              }}
            />
            <div className="relative">
              <img
                src="/images/icon-small.png"
                alt=""
                className="mx-auto h-14 w-14 rounded-2xl shadow-xl shadow-black/30"
              />
              <h2 className="display mt-6 text-[28px] font-semibold text-white sm:text-[38px]">
                {t("downloadTitle")}
              </h2>
              <p className="mx-auto mt-3 max-w-lg text-[14px] leading-7 text-white/65">
                {t("downloadText")}
              </p>

              {/* 挑平台 */}
              <div className="mx-auto mt-8 flex w-fit items-center gap-1 rounded-xl border border-white/15 p-1">
                {PLATFORMS.map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setPlatform(item.key)}
                    aria-pressed={platform === item.key}
                    className={`flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[13px] sm:px-4 font-medium transition ${
                      platform === item.key ? "bg-action text-white" : "text-white/70 hover:text-white"
                    }`}
                  >
                    <item.Icon size={13} />
                    {item.label}
                  </button>
                ))}
              </div>

              {/* 挑架构 */}
              <div className="mx-auto mt-5 grid max-w-lg gap-2">
                {current.builds.map((build) => (
                  <a
                    key={build.name}
                    href={`${RELEASE}/${build.name}`}
                    className="flex items-center gap-3 rounded-xl border border-line bg-elevated px-4 py-3 text-left transition hover:border-accent"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-accent-soft">
                      <Download size={15} className="text-accent" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-medium text-ink">
                        {current.label} · {build.label}
                      </span>
                      <span className="block truncate text-[11px] text-muted">{build.name}</span>
                    </span>
                    <span className="shrink-0 text-[12px] tabular-nums text-muted">{build.size}</span>
                  </a>
                ))}
              </div>

              <p className="mt-5 text-[12px] text-muted">{t(current.hint)}</p>
              <p className="mt-2 text-[12px] text-muted">{t("downloadMeta")}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
