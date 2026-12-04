import { useState } from "react";
import { useI18n } from "../i18n";
import { useToast } from "../lib/toast";
import {
  APP_VERSION,
  PLATFORM_BUILDS,
  detectOS,
  type PlatformTab,
} from "../lib/downloads";

const FAQS = [
  {
    zhQ: "RepoOtter 会修改我的 Git 仓库或自动删除文件吗？",
    zhA: "绝对不会。RepoOtter 使用 go-git 以严格只读模式解析仓库状态，绝不触碰 .git/index；在清理视图中也只提供路径定位与清理命令参考，所有删除动作完全由你确认执行。",
    enQ: "Will RepoOtter modify my Git repos or auto-delete files?",
    enA: "Never. RepoOtter uses go-git in read-only mode without touching .git/index, and never deletes files automatically.",
  },
  {
    zhQ: "没有联网时，技术栈识别和标签分类还能工作吗？",
    zhA: "完全可以。语言识别由内置的 go-enry 引擎在本地完成，自动标签规则基于本地 Git Remote 配置与目录名匹配，100% 离线运行。",
    enQ: "Does tech stack detection work completely offline?",
    enA: "Yes. Language detection runs locally via embedded go-enry, and auto-tagging uses local Git config metadata.",
  },
  {
    zhQ: "本地有 500 个以上的仓库时扫描速度如何？",
    zhA: "后端采用 Go 并发目录遍历并忽略庞大的 node_modules/.git 深层对象冗余扫描，常规数百个仓库可在数百毫秒内完成索引。",
    enQ: "How fast is scanning with 500+ local repositories?",
    enA: "Powered by concurrent Go traversal, hundreds of repositories are indexed within a few hundred milliseconds.",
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

  const [currentTab, setCurrentTab] = useState<PlatformTab>(initialPlatformTab);
  const [openFaq, setOpenFaq] = useState<number>(0);

  const builds = PLATFORM_BUILDS[currentTab];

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
              v{APP_VERSION} · GPL-3.0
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

          {/* 动态下载内容区 */}
          <div className="max-w-2xl mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
              {builds.map((build) => (
                <a
                  key={build.file}
                  href={build.url}
                  onClick={() =>
                    showToast(
                      lang === "zh"
                        ? `正在下载 ${build.file}...`
                        : `Downloading ${build.file}...`,
                    )
                  }
                  className={
                    build.recommended
                      ? "p-4 rounded-2xl border-2 border-indigo-500 bg-indigo-50/40 dark:bg-indigo-500/10 text-left hover:bg-indigo-50 dark:hover:bg-indigo-500/15 transition-all cursor-pointer block"
                      : "p-4 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-left hover:border-indigo-400 transition-all cursor-pointer block"
                  }
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-900 dark:text-white text-sm">
                      {lang === "zh" ? build.titleZh : build.titleEn}
                    </span>
                    {build.recommended && currentTab === "mac" && (
                      <span className="px-2 py-0.5 rounded bg-indigo-600 text-white font-mono text-[10px]">
                        {lang === "zh" ? "推荐" : "Recommended"}
                      </span>
                    )}
                  </div>
                  <div className="font-mono text-xs text-slate-600 dark:text-zinc-400 truncate">
                    {build.file} · {build.size}
                  </div>
                </a>
              ))}
            </div>

            {currentTab === "mac" && (
              <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-xs text-slate-600 dark:text-zinc-400 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span>
                  {lang === "zh"
                    ? "首次打开若遇 Gatekeeper 提示，终端执行："
                    : "If Gatekeeper prompts on first launch, run:"}
                </span>
                <button
                  type="button"
                  onClick={() => copyText("xattr -cr /Applications/RepoOtter.app")}
                  className="px-2.5 py-1 rounded bg-slate-50 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 font-mono text-[11px] text-indigo-600 dark:text-indigo-400 hover:border-indigo-400 cursor-pointer shrink-0"
                >
                  xattr -cr /Applications/RepoOtter.app ({lang === "zh" ? "点击复制" : "Click to copy"})
                </button>
              </div>
            )}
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
