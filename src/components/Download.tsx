import { useMemo, useState } from "react";
import { Check, Copy, Download as DownloadIcon, ExternalLink, ShieldCheck } from "lucide-react";
import { useI18n } from "../i18n";
import { useToast } from "../lib/toast";
import { useRelease } from "../lib/release";
import {
  MD5SUMS_URL,
  SHA256SUMS_URL,
  buildPlatformCards,
  detectOS,
  type PlatformTab,
} from "../lib/downloads";

const FAQS = [
  {
    zhQ: "RepoOtter 的「安全清理」会误删我的源代码或修改 Git 仓库吗？",
    zhA: "绝不会。Git 状态与索引全程通过 go-git 只读解析；绿灯清理使用与展示表隔离的独立安全白名单（排除 packages/build/bin/out/env 等多义目录），并叠加清单佐证与 Git 跟踪文件拦截，且一律经你二次确认后移入系统废纸篓，随时可还原。",
    enQ: "Can RepoOtter accidentally delete source code or mutate Git repos?",
    enA: "Never. Git inspection is strictly read-only via go-git. Cleanup uses a dedicated whitelist (excluding ambiguous names like packages/build/bin), verifies manifests and git-tracked files, requires explicit confirmation, and moves items only to the OS Trash.",
  },
  {
    zhQ: "RepoOtter 会在什么情况下联网？会上传我的代码或路径吗？",
    zhA: "核心扫描、空间分析、依赖反查与清理 100% 离线运行。应用没有任何遥测或账号系统，仅在主动检查/自动更新以及（若启用的）安全漏洞查询时发起公开只读请求，绝不上传源码、路径或 .env 文件。",
    enQ: "When does RepoOtter connect to the internet?",
    enA: "All core features run 100% offline with zero telemetry. Outbound network calls only occur for user-triggered update checks/downloads and (when enabled) public vulnerability lookups—never uploading code, paths, or .env files.",
  },
  {
    zhQ: "下载后如何使用 MD5 验证安装包完整性？",
    zhA: "在 macOS 终端运行 md5 <安装包路径>，Linux 运行 md5sum <安装包路径>，Windows 运行 certutil -hashfile <安装包路径> MD5，将输出的 32 位哈希值与本页显示的 MD5 校验值比对一致即可。",
    enQ: "How do I verify my download with MD5?",
    enA: "Run `md5 <file>` on macOS, `md5sum <file>` on Linux, or `certutil -hashfile <file> MD5` on Windows and verify it matches the 32-character MD5 shown on the download card.",
  },
  {
    zhQ: "用了很多 git worktree，会被误判成重复克隆吗？",
    zhA: "不会。RepoOtter 自动识别关联 Git Worktree 及其主仓库路径，在项目列表中标注 Worktree 徽标，并在重复克隆统计中自动排除。",
    enQ: "Will Git Worktrees be falsely flagged as duplicate clones?",
    enA: "No. RepoOtter detects linked Git worktrees via commondir, badges them clearly in the list, and excludes them from duplicate clone warnings.",
  },
];

function initialPlatformTab(): PlatformTab {
  const os = detectOS();
  if (os === "win") return "win";
  if (os === "linux") return "linux";
  return "mac";
}

export function DownloadSection() {
  const { lang, t } = useI18n();
  const { showToast, copyText } = useToast();
  const { version, manifest, md5ByFile } = useRelease();

  const [currentTab, setCurrentTab] = useState<PlatformTab>(initialPlatformTab);
  const [openFaq, setOpenFaq] = useState<number>(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const platformBuilds = useMemo(
    () => buildPlatformCards(version, manifest, md5ByFile),
    [version, manifest, md5ByFile],
  );
  const builds = platformBuilds[currentTab];

  const handleCopyMd5 = (key: string, md5: string) => {
    copyText(md5);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey((cur) => (cur === key ? null : cur)), 1500);
  };

  return (
    <section
      id="cleanup"
      className="py-20 sm:py-28 bg-white dark:bg-[#0C0C0F] border-t border-slate-200/80 dark:border-zinc-800/80 transition-colors"
    >
      <div id="download" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 多平台下载选项卡卡片 */}
        <div className="rounded-3xl bg-[#F8FAFC] dark:bg-[#121216] border border-slate-200 dark:border-zinc-800 shadow-xl shadow-slate-200/40 dark:shadow-black/50 p-6 sm:p-10 mb-20">
          <div className="text-center max-w-xl mx-auto mb-8">
            <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/25 font-mono text-xs font-semibold">
              v{version} · GPL-3.0
            </span>
            <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {t("dlHeading")}
            </h2>
            <p className="mt-2 text-sm text-slate-500 dark:text-zinc-400">{t("dlSub")}</p>
          </div>

          {/* 平台 Tabs */}
          <div className="flex justify-center gap-2 mb-6">
            {(
              [
                { key: "mac", label: "macOS" },
                { key: "win", label: "Windows" },
                { key: "linux", label: "Linux" },
              ] as const
            ).map((tab) => (
              <button
                type="button"
                key={tab.key}
                onClick={() => setCurrentTab(tab.key)}
                className={
                  currentTab === tab.key
                    ? "px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-indigo-600 text-white shadow-sm transition-all cursor-pointer"
                    : "px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800 hover:bg-slate-100 dark:hover:bg-zinc-800 transition-all cursor-pointer"
                }
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* 动态下载卡片：仅展示清晰「下载」按钮与 MD5 校验值，不展示完整文件名 */}
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
              {builds.map((build) => (
                <div
                  key={build.artifactKey}
                  className={
                    build.recommended
                      ? "p-5 rounded-2xl border-2 border-indigo-500 bg-indigo-50/35 dark:bg-indigo-500/10 flex flex-col justify-between gap-4"
                      : "p-5 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 flex flex-col justify-between gap-4"
                  }
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-slate-900 dark:text-white text-base">
                        {lang === "zh" ? build.titleZh : build.titleEn}
                      </span>
                      {build.recommended && (
                        <span className="px-2 py-0.5 rounded bg-indigo-600 text-white font-mono text-[10px]">
                          {lang === "zh" ? "推荐" : "Recommended"}
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-xs text-slate-500 dark:text-zinc-400">
                      {build.archTag} · {build.size}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <a
                      href={build.url}
                      onClick={() =>
                        showToast(
                          lang === "zh"
                            ? `开始下载 ${build.titleZh} 安装包…`
                            : `Downloading ${build.titleEn}…`,
                        )
                      }
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                    >
                      <DownloadIcon size={15} />
                      <span>{t("dlBtn")}</span>
                    </a>

                    {/* MD5 校验值提示栏 */}
                    <div className="p-2.5 rounded-xl bg-white/90 dark:bg-zinc-950/90 border border-slate-200/90 dark:border-zinc-800 text-[11px]">
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-600 dark:text-zinc-300">
                          <ShieldCheck size={12} className="text-emerald-500" />
                          <span>{t("dlMd5Label")}</span>
                        </span>
                        {build.md5 ? (
                          <button
                            type="button"
                            onClick={() => handleCopyMd5(build.artifactKey, build.md5)}
                            className="inline-flex items-center gap-1 text-indigo-600 dark:text-indigo-400 hover:underline font-medium cursor-pointer"
                          >
                            {copiedKey === build.artifactKey ? (
                              <Check size={11} className="text-emerald-500" />
                            ) : (
                              <Copy size={11} />
                            )}
                            <span>{t("dlMd5Copy")}</span>
                          </button>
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
                      </div>
                      <div
                        className="font-mono text-[10px] text-slate-500 dark:text-zinc-400 break-all select-all"
                        title={build.md5 || t("dlMd5Loading")}
                      >
                        {build.md5 || t("dlMd5Loading")}
                      </div>
                      <div className="mt-1 text-[10px] text-slate-400 dark:text-zinc-500">
                        {lang === "zh"
                          ? `验证命令：${build.verifyCmd}`
                          : `Verify via: ${build.verifyCmd}`}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* 完整校验和文件入口 */}
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500 dark:text-zinc-400">
              <a
                href={MD5SUMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <span>MD5SUMS</span>
                <ExternalLink size={11} />
              </a>
              <span>·</span>
              <a
                href={SHA256SUMS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
              >
                <span>SHA256SUMS</span>
                <ExternalLink size={11} />
              </a>
            </div>
          </div>
        </div>

        {/* 精简手风琴 FAQ */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white text-center mb-8">
            {t("faqHeading")}
          </h3>
          <div className="space-y-3">
            {FAQS.map((item, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={item.zhQ}
                  className={`rounded-2xl bg-[#F8FAFC] dark:bg-[#121216] border ${
                    isOpen
                      ? "border-indigo-400 dark:border-indigo-500/60 shadow-xs"
                      : "border-slate-200 dark:border-zinc-800"
                  } overflow-hidden transition-all`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-bold text-sm text-slate-900 dark:text-white">
                      {lang === "zh" ? item.zhQ : item.enQ}
                    </span>
                    <span className="font-mono text-indigo-600 dark:text-indigo-400 text-lg font-bold">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-2 border-t border-slate-200/80 dark:border-zinc-800 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                      {lang === "zh" ? item.zhA : item.enA}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
