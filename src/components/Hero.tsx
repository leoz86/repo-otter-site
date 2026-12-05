import { useEffect, useMemo, useState } from "react";
import { Check, Copy, Download as DownloadIcon, ShieldCheck } from "lucide-react";
import { useI18n } from "../i18n";
import { useToast } from "../lib/toast";
import { useRelease } from "../lib/release";
import {
  MD5SUMS_URL,
  buildOsConfigs,
  detectOS,
  type OsKey,
} from "../lib/downloads";
import { AppPreview } from "./AppPreview";

const OS_KEYS: OsKey[] = ["mac-arm", "mac-intel", "win", "linux"];

export function Hero() {
  const { lang, t } = useI18n();
  const { showToast, copyText } = useToast();
  const { version, manifest, md5ByFile } = useRelease();

  const [selectedOS, setSelectedOS] = useState<OsKey>("mac-arm");
  useEffect(() => {
    setSelectedOS(detectOS());
  }, []);
  const [gatekeeperOpen, setGatekeeperOpen] = useState(false);
  const [copiedMd5, setCopiedMd5] = useState(false);

  const osConfigs = useMemo(
    () => buildOsConfigs(version, manifest, md5ByFile),
    [version, manifest, md5ByFile],
  );
  const cfg = osConfigs[selectedOS];

  function handleDownloadClick() {
    showToast(
      lang === "zh"
        ? `正在下载 ${cfg.zhTitle} 安装包…`
        : `Downloading ${cfg.enTitle} installer…`,
    );
  }

  function handleCopyMd5() {
    if (!cfg.md5) return;
    copyText(cfg.md5);
    setCopiedMd5(true);
    window.setTimeout(() => setCopiedMd5(false), 1500);
  }

  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 hero-pattern pointer-events-none" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[820px] h-[320px] bg-indigo-500/10 dark:bg-indigo-500/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* 核心卖点胶囊 */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50/90 border border-indigo-200/80 text-xs font-mono font-medium text-indigo-700 dark:bg-indigo-500/10 dark:border-indigo-500/25 dark:text-indigo-300 mb-6">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>
            v{version} · {t("heroPill")}
          </span>
        </div>

        {/* 主标题 */}
        <h1 className="max-w-4xl mx-auto text-3xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.14] mb-6">
          {t("heroTitleLine1")}
          {lang === "en" ? " " : ""}
          <br className="hidden sm:inline" />
          <span className="text-indigo-600 dark:text-indigo-400">{t("heroTitleLine2")}</span>
        </h1>

        {/* 痛点副标题 */}
        <p className="max-w-3xl mx-auto text-base sm:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed mb-9">
          {t("heroSubtitlePrefix")}
          <code className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-sm text-slate-800 dark:bg-zinc-900 dark:border-zinc-800 dark:text-indigo-300">
            qwen3-8b.gguf
          </code>
          {t("heroSubtitleSuffix")}
        </p>

        {/* 智能 OS 识别下载器（不展示完整文件名，仅显示下载与 MD5 校验提示） */}
        <div className="max-w-xl mx-auto mb-14">
          <div className="inline-flex flex-wrap justify-center items-center p-1 rounded-xl bg-slate-100 border border-slate-200/90 dark:bg-zinc-900 dark:border-zinc-800 mb-4 text-xs font-medium">
            {OS_KEYS.map((key) => {
              const active = selectedOS === key;
              return (
                <button
                  type="button"
                  key={key}
                  onClick={() => setSelectedOS(key)}
                  className={
                    active
                      ? "px-3 py-1.5 rounded-lg transition-all cursor-pointer bg-white text-indigo-600 shadow-2xs font-semibold dark:bg-zinc-800 dark:text-indigo-300"
                      : "px-3 py-1.5 rounded-lg transition-all cursor-pointer text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                  }
                >
                  {osConfigs[key].label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-3">
            <a
              href={cfg.url}
              onClick={handleDownloadClick}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-indigo-600/25 transition-all cursor-pointer"
            >
              <DownloadIcon size={18} className="shrink-0" />
              <span>
                {t("dlBtn")} · {lang === "zh" ? cfg.zhTitle : cfg.enTitle}
              </span>
              <span className="px-1.5 py-0.5 rounded bg-white/15 font-mono text-xs">
                {cfg.size}
              </span>
            </a>

            <a
              href="#preview"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:border-zinc-800 dark:text-zinc-200 font-medium text-sm shadow-2xs transition-all"
            >
              <span className="w-2 h-2 rounded-full bg-indigo-500" />
              <span>{t("heroDemoBtn")}</span>
            </a>
          </div>

          {/* MD5 校验提示条 */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-zinc-900/90 border border-slate-200 dark:border-zinc-800 text-[11px] text-slate-600 dark:text-zinc-400">
            <ShieldCheck size={13} className="text-emerald-500 shrink-0" />
            <span className="font-semibold text-slate-700 dark:text-zinc-200">
              {t("dlMd5Label")}:
            </span>
            {cfg.md5 ? (
              <>
                <code className="font-mono text-indigo-600 dark:text-indigo-300 select-all">
                  {cfg.md5}
                </code>
                <button
                  type="button"
                  onClick={handleCopyMd5}
                  className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-slate-100 hover:bg-slate-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-slate-700 dark:text-zinc-200 font-medium cursor-pointer transition-colors"
                >
                  {copiedMd5 ? <Check size={11} className="text-emerald-500" /> : <Copy size={11} />}
                  <span>{t("copyBtn")}</span>
                </button>
              </>
            ) : (
              <a
                href={MD5SUMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                MD5SUMS
              </a>
            )}
            <span className="hidden sm:inline text-slate-400 dark:text-zinc-500">
              · {lang === "zh" ? cfg.verifyHintZh : cfg.verifyHintEn}
            </span>
          </div>

          {/* macOS Gatekeeper 折叠提示 */}
          {(selectedOS === "mac-arm" || selectedOS === "mac-intel") && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => setGatekeeperOpen((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-800 dark:text-zinc-400 dark:hover:text-zinc-200 transition-colors cursor-pointer"
              >
                <span>{t("gatekeeperToggle")}</span>
              </button>
              {gatekeeperOpen && (
                <div className="mt-2 p-3 rounded-xl bg-white border border-slate-200 dark:bg-zinc-900 dark:border-zinc-800 text-left text-xs text-slate-600 dark:text-zinc-400 max-w-md mx-auto">
                  <p className="mb-1.5">{t("gatekeeperDesc")}</p>
                  <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-slate-50 border border-slate-200 dark:bg-zinc-950 dark:border-zinc-800 font-mono text-[11px] text-indigo-600 dark:text-indigo-400">
                    <code className="truncate">xattr -cr /Applications/RepoOtter.app</code>
                    <button
                      type="button"
                      onClick={() => copyText("xattr -cr /Applications/RepoOtter.app")}
                      className="shrink-0 text-slate-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-300 font-semibold cursor-pointer"
                    >
                      {t("copyBtn")}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* 0.2.0-beta 1:1 交互式桌面端模拟器 */}
        <AppPreview />
      </div>
    </section>
  );
}
