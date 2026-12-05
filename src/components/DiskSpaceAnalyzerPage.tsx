import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Cpu,
  Download,
  GitBranch,
  Layers,
  PieChart,
  Search,
} from "lucide-react";
import { useI18n } from "../i18n";

const DIMENSIONS = [
  {
    key: "source",
    color: "bg-indigo-500",
    zhLabel: "项目源码 (Source)",
    enLabel: "Source Code",
    zhDesc: "真正属于你的业务代码与文档，并借助 go-enry 按编程语言精确统计占比。",
    enDesc: "Your actual code and docs, broken down accurately by programming language via go-enry.",
  },
  {
    key: "deps",
    color: "bg-amber-500",
    zhLabel: "依赖目录 (Dependencies)",
    enLabel: "Dependencies",
    zhDesc: "自动归类 node_modules、.venv、Pods、vendor 等依赖体积，一眼识别虚胖项目。",
    enDesc: "Groups node_modules, .venv, Pods, vendor, and shared Go module cache usage separately.",
  },
  {
    key: "build",
    color: "bg-slate-400",
    zhLabel: "构建产物 (Build)",
    enLabel: "Build Artifacts",
    zhDesc: "汇总 target、.next、dist、.gradle、DerivedData 等编译输出目录。",
    enDesc: "Isolates target/, .next/, dist/, .gradle/, and DerivedData outputs from source code.",
  },
  {
    key: "vcs",
    color: "bg-violet-500",
    zhLabel: "版本历史 (.git)",
    enLabel: "Git History (.git)",
    zhDesc: "发现因为历史提交过大型二进制或 packfile 膨胀而暴涨的 .git 目录。",
    enDesc: "Spots bloated .git packfiles caused by accidental binary commits or stale history.",
  },
  {
    key: "ide",
    color: "bg-cyan-500",
    zhLabel: "IDE 与缓存 (.idea / cache)",
    enLabel: "IDE & Tool Caches",
    zhDesc: "区分编辑器索引、测试覆盖率与工具临时缓存，让空间账目清晰透明。",
    enDesc: "Separates editor indexes, coverage reports, and tool caches for crystal-clear accounting.",
  },
  {
    key: "ai",
    color: "bg-rose-500",
    zhLabel: "本地 AI 模型权重",
    enLabel: "Local AI Model Weights",
    zhDesc: "自动嗅探遗落在项目中的 .gguf、.safetensors、.pt、.onnx、.bin 等 GB 级模型文件。",
    enDesc: "Detects multi-GB .gguf, .safetensors, .pt, and .onnx weights hidden inside repos.",
  },
];

export function DiskSpaceAnalyzerPage() {
  const { lang, lp, t } = useI18n();
  const isZh = lang === "zh";

  return (
    <main className="relative pt-28 pb-24 sm:pt-36 overflow-hidden">
      <div className="absolute inset-0 hero-pattern pointer-events-none" />
      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          to={lp("/")}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400 transition-colors mb-4"
        >
          <ArrowLeft size={13} />
          <span>{t("releasesBackHome")}</span>
        </Link>

        {/* Header */}
        <div className="pb-8 border-b border-slate-200/80 dark:border-zinc-800/80">
          <span className="text-xs font-mono font-bold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">
            DEVELOPER DISK SPACE ANALYZER · TREEMAP
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            {isZh
              ? "专为开发者打造的 Treemap 磁盘空间分析工具"
              : "Treemap Disk Space Analyzer Built for Developers"}
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-7 text-slate-600 dark:text-zinc-400 max-w-3xl">
            {isZh
              ? "普通磁盘扫描工具只能告诉你「某文件夹占了 8 GB」，却分不清里面哪些是你的业务代码、哪些是可重建的 node_modules / target、哪些是重复克隆的 Git 仓库或遗忘的 .gguf 模型权重。RepoOtter 直接按代码工程语义拆解整盘空间。"
              : "Generic disk visualizers only tell you a folder is 8 GB—they cannot separate your source code from regeneratable dependencies, bloated .git packs, duplicate Git clones, or forgotten .gguf AI weights. RepoOtter analyzes disk usage with code-engineering semantics."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={lp("/#download")}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors"
            >
              <Download size={15} />
              <span>{isZh ? "免费下载 RepoOtter" : "Download RepoOtter Free"}</span>
            </Link>
            <Link
              to={lp("/clean-dev-cache")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-zinc-200 hover:border-indigo-400 transition-colors"
            >
              <span>{isZh ? "查看缓存与依赖清理指南" : "Dev Cache Cleanup Guide"}</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="mt-10 space-y-10">
          {/* Screenshot showcase */}
          <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-3">
              <PieChart size={17} className="text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {isZh
                  ? "多目录交互式 Treemap：按目录、分类、语言三维钻取"
                  : "Interactive Multi-Root Treemap: Drill Down by Directory, Category, or Language"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-4">
              {isZh
                ? "基于 d3-hierarchy 驱动的 Treemap 支持从全部工作区下钻到单个目录和单个代码仓库，并实时对比 Top 15 占用排行，扫描 500+ 项目依然秒级响应。"
                : "Powered by d3-hierarchy, drill from all workspace roots down into individual grouping folders and repositories with a live Top 15 breakdown—fast even across 500+ local repos."}
            </p>
            <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-zinc-800">
              <img
                src="/images/app-space-root-v5.webp"
                alt={
                  isZh
                    ? "RepoOtter 交互式 Treemap 开发者磁盘空间分析界面"
                    : "RepoOtter interactive Treemap developer disk space analyzer view"
                }
                loading="lazy"
                className="w-full h-auto block"
              />
            </div>
          </section>

          {/* 6 Engineering Dimensions */}
          <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 sm:p-7">
            <div className="flex items-center gap-2.5 mb-4">
              <Layers size={18} className="text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {isZh ? "六维工程空间拆解：一眼区分源码与虚胖" : "6-Way Engineering Space Breakdown"}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {DIMENSIONS.map((dim) => (
                <div
                  key={dim.key}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/70 border border-slate-200/80 dark:border-zinc-800"
                >
                  <div className="flex items-center gap-2 font-bold text-sm text-slate-900 dark:text-white mb-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${dim.color} shrink-0`} />
                    <span>{isZh ? dim.zhLabel : dim.enLabel}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {isZh ? dim.zhDesc : dim.enDesc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Duplicate Git Repos + AI Models + Dep Lookup */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6">
              <GitBranch size={18} className="text-violet-500 mb-3" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                {isZh ? "找出重复克隆的 Git 仓库" : "Find Duplicate Git Clones"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                {isZh
                  ? "按规范化的 Git Remote（自动统一 SSH 与 HTTPS）识别跨目录重复 clone 的仓库，按最近活跃度推荐保留项；同时自动识别 Git Worktree，绝不误报。"
                  : "Matches normalized Git remotes across SSH & HTTPS to spot duplicate clones across folders and recommends which copy to keep—while automatically excluding linked Git Worktrees."}
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6">
              <Cpu size={18} className="text-rose-500 mb-3" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                {isZh ? "本地 AI 模型权重雷达" : "Local AI Model Weight Radar"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                {isZh
                  ? "做本地大模型实验后最容易忘记删权重文件。RepoOtter 自动标出 .gguf、.safetensors、.pt、.pth、.onnx 等大文件及其准确路径与体积。"
                  : "Never lose track of multi-GB weights left from local LLM experiments. Automatically flags .gguf, .safetensors, .pt, .pth, and .onnx files with exact paths and sizes."}
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6">
              <Search size={18} className="text-indigo-500 mb-3" />
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                {isZh ? "全盘依赖反查与工程体检" : "Dependency Lookup & Health Check"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                {isZh
                  ? "用 dep:react 或 dep:gin 秒查本机哪些仓库用了某个包；配合 email:、has:env、is:worktree 筛选与 Cmd+K 快速直达编辑器和终端。"
                  : "Search dep:react or dep:gin to find every local repo using a dependency, filter with email:/has:env/is:worktree, and jump right into your IDE or terminal via Cmd+K."}
              </p>
            </section>
          </div>

          {/* CTA */}
          <section className="rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/40 dark:bg-indigo-500/10 p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {isZh
                  ? "给你的开发机做一次秒级全盘空间 X 光透视"
                  : "Run a millisecond disk X-Ray across all your local projects"}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
                {isZh
                  ? "无需账号、零遥测、纯 Go 原生加速，开源免费。"
                  : "No account, zero telemetry, native Go speed, free & open-source."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to={lp("/#download")}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <Download size={15} />
                <span>{t("navCta")}</span>
              </Link>
              <Link
                to={lp("/vs/npkill-wiztree")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-zinc-200 hover:border-indigo-400 transition-colors"
              >
                <span>{isZh ? "对比 npkill / WizTree" : "Compare vs npkill & WizTree"}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
