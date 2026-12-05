import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Download, Minus, Scale, X } from "lucide-react";
import { useI18n } from "../i18n";

type CellKind = "yes" | "partial" | "no";

interface CompareRow {
  zhFeature: string;
  enFeature: string;
  repootter: { kind: CellKind; zh: string; en: string };
  npkill: { kind: CellKind; zh: string; en: string };
  wiztree: { kind: CellKind; zh: string; en: string };
  daisydisk: { kind: CellKind; zh: string; en: string };
}

const COMPARE_ROWS: CompareRow[] = [
  {
    zhFeature: "跨平台支持",
    enFeature: "Cross-Platform",
    repootter: { kind: "yes", zh: "macOS / Windows / Linux", en: "macOS / Windows / Linux" },
    npkill: { kind: "yes", zh: "全平台 (Node CLI)", en: "All OS (Node CLI)" },
    wiztree: { kind: "no", zh: "仅 Windows", en: "Windows only" },
    daisydisk: { kind: "no", zh: "仅 macOS", en: "macOS only" },
  },
  {
    zhFeature: "多语言工程依赖清理",
    enFeature: "Multi-Language Dev Cleanup",
    repootter: { kind: "yes", zh: "node_modules / target / .venv / Pods / .gradle 等", en: "node_modules, target, .venv, Pods, .gradle, etc." },
    npkill: { kind: "partial", zh: "主打 node_modules（支持自定义目标名）", en: "Focused on node_modules (custom target flag)" },
    wiztree: { kind: "no", zh: "无工程语义，需手动逐目录翻找", en: "Generic folders only" },
    daisydisk: { kind: "no", zh: "无工程语义，需手动逐目录翻找", en: "Generic folders only" },
  },
  {
    zhFeature: "防误删护栏（清单佐证 + Git 跟踪拦截）",
    enFeature: "Safety Gates (Manifest + Git-Tracked Check)",
    repootter: { kind: "yes", zh: "四重护栏 + 移入系统废纸篓可逆恢复", en: "4 safety gates + reversible OS Trash" },
    npkill: { kind: "partial", zh: "直接删除（可选废纸篓，无 Git 跟踪检查）", en: "Direct delete by default (no git-tracked check)" },
    wiztree: { kind: "no", zh: "通用文件删除，需自行判断风险", en: "Manual deletion, user judges risk" },
    daisydisk: { kind: "no", zh: "通用文件删除，需自行判断风险", en: "Manual deletion, user judges risk" },
  },
  {
    zhFeature: "整机开发缓存（npm / Go / Gradle / Xcode）",
    enFeature: "Global Dev Caches (npm / Go / Gradle / Xcode)",
    repootter: { kind: "yes", zh: "自动汇总 + 一键复制官方 CLI 清理命令", en: "Auto-audited + 1-click official CLI commands" },
    npkill: { kind: "no", zh: "不支持系统级缓存汇总", en: "Not supported" },
    wiztree: { kind: "no", zh: "仅显示目录大小", en: "Shows raw folder sizes only" },
    daisydisk: { kind: "no", zh: "仅显示目录大小", en: "Shows raw folder sizes only" },
  },
  {
    zhFeature: "交互式 Treemap 源码 / 依赖 / 构建占比",
    enFeature: "Treemap (Source vs Deps vs Build vs .git)",
    repootter: { kind: "yes", zh: "按代码工程 6 维分类 + 语言占比", en: "6 engineering categories + language breakdown" },
    npkill: { kind: "no", zh: "无可视化空间分析", en: "No disk visualizer" },
    wiztree: { kind: "partial", zh: "极速 NTFS Treemap（仅按文件/后缀）", en: "Ultra-fast NTFS Treemap (files/extensions only)" },
    daisydisk: { kind: "partial", zh: "精美旭日图（仅按通用目录）", en: "Sunburst chart (generic directories only)" },
  },
  {
    zhFeature: "重复 Git 仓库识别 & Worktree 排除",
    enFeature: "Duplicate Git Clones & Worktree Awareness",
    repootter: { kind: "yes", zh: "按 Remote 精准归组，自动排除 Worktree", en: "Matches remotes & excludes Git Worktrees" },
    npkill: { kind: "no", zh: "不支持", en: "Not supported" },
    wiztree: { kind: "no", zh: "不支持", en: "Not supported" },
    daisydisk: { kind: "no", zh: "不支持", en: "Not supported" },
  },
  {
    zhFeature: "AI 模型权重雷达 (.gguf / .safetensors)",
    enFeature: "AI Model Weight Radar (.gguf / .safetensors)",
    repootter: { kind: "yes", zh: "自动识别模型格式、路径与体积", en: "Auto-detects formats, paths & sizes" },
    npkill: { kind: "no", zh: "不支持", en: "Not supported" },
    wiztree: { kind: "partial", zh: "可手动按后缀筛选", en: "Manual extension filter" },
    daisydisk: { kind: "no", zh: "需手动翻找大文件", en: "Manual browsing" },
  },
  {
    zhFeature: "授权与价格",
    enFeature: "License & Pricing",
    repootter: { kind: "yes", zh: "完全免费 · GPL-3.0 开源", en: "Free · GPL-3.0 Open Source" },
    npkill: { kind: "yes", zh: "免费 · MIT 开源", en: "Free · MIT Open Source" },
    wiztree: { kind: "partial", zh: "个人免费，商用付费（闭源）", en: "Free personal, paid commercial (closed)" },
    daisydisk: { kind: "no", zh: "付费软件（闭源）", en: "Paid ($9.99+, closed source)" },
  },
];

function Badge({ cell, isZh }: { cell: { kind: CellKind; zh: string; en: string }; isZh: boolean }) {
  const icon =
    cell.kind === "yes" ? (
      <Check size={14} className="text-emerald-500 shrink-0 mt-0.5" />
    ) : cell.kind === "partial" ? (
      <Minus size={14} className="text-amber-500 shrink-0 mt-0.5" />
    ) : (
      <X size={14} className="text-slate-400 dark:text-zinc-600 shrink-0 mt-0.5" />
    );
  return (
    <div className="flex items-start gap-1.5">
      {icon}
      <span className="leading-relaxed">{isZh ? cell.zh : cell.en}</span>
    </div>
  );
}

export function ComparisonPage() {
  const { lang, lp, t } = useI18n();
  const isZh = lang === "zh";

  return (
    <main className="relative pt-28 pb-24 sm:pt-36 overflow-hidden">
      <div className="absolute inset-0 hero-pattern pointer-events-none" />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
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
            TOOL COMPARISON · DEVELOPER DISK CLEANERS
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            {isZh
              ? "RepoOtter vs npkill、WizTree 与 DaisyDisk：开发者该如何选择？"
              : "RepoOtter vs npkill, WizTree & DaisyDisk: Which Should Developers Use?"}
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-7 text-slate-600 dark:text-zinc-400 max-w-3xl">
            {isZh
              ? "npkill 擅长在终端快速删 node_modules，WizTree 和 DaisyDisk 是优秀的通用全盘空间浏览器。而当你的痛点集中在「几十上百个多语言代码仓库、系统开发缓存、重复克隆与日常快速打开项目」时，RepoOtter 补上了工程语义与安全护栏这一环。"
              : "npkill is great for quick terminal node_modules deletion; WizTree and DaisyDisk excel at generic full-drive browsing. RepoOtter is purpose-built for developers managing dozens of multi-language repos, global dev caches, Git Worktrees, and safe reversible cleanup."}
          </p>
        </div>

        <div className="mt-10 space-y-10">
          {/* Matrix Table */}
          <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-5 sm:p-7">
            <div className="flex items-center gap-2.5 mb-5">
              <Scale size={18} className="text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {isZh ? "核心能力维度对比" : "Feature-by-Feature Comparison"}
              </h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[740px]">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-zinc-800 font-mono text-xs text-slate-500 dark:text-zinc-400">
                    <th className="py-3 pr-4 w-[19%]">{isZh ? "对比维度" : "Capability"}</th>
                    <th className="py-3 px-3 w-[23%] text-indigo-600 dark:text-indigo-300 bg-indigo-50/60 dark:bg-indigo-500/10 rounded-t-lg">
                      RepoOtter (獭库)
                    </th>
                    <th className="py-3 px-3 w-[19%]">npkill</th>
                    <th className="py-3 px-3 w-[19%]">WizTree</th>
                    <th className="py-3 pl-3 w-[20%]">DaisyDisk</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/80 text-slate-700 dark:text-zinc-300">
                  {COMPARE_ROWS.map((row) => (
                    <tr key={row.enFeature}>
                      <td className="py-3.5 pr-4 font-semibold text-slate-900 dark:text-white">
                        {isZh ? row.zhFeature : row.enFeature}
                      </td>
                      <td className="py-3.5 px-3 bg-indigo-50/35 dark:bg-indigo-500/5 font-medium text-slate-900 dark:text-zinc-100">
                        <Badge cell={row.repootter} isZh={isZh} />
                      </td>
                      <td className="py-3.5 px-3">
                        <Badge cell={row.npkill} isZh={isZh} />
                      </td>
                      <td className="py-3.5 px-3">
                        <Badge cell={row.wiztree} isZh={isZh} />
                      </td>
                      <td className="py-3.5 pl-3">
                        <Badge cell={row.daisydisk} isZh={isZh} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Honest Recommendations */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6">
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                {isZh ? "什么时候继续用 WizTree / DaisyDisk？" : "When to use WizTree / DaisyDisk"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                {isZh
                  ? "如果你要排查视频素材、系统备份、照片图库或整个 C 盘/系统卷上的非开发大文件，WizTree（Windows）和 DaisyDisk（macOS）仍是极佳的通用磁盘浏览器。"
                  : "If you need to inspect video archives, photo libraries, Time Machine snapshots, or non-code files across an entire drive, WizTree (Windows) and DaisyDisk (macOS) remain great general-purpose tools."}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6">
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                {isZh ? "什么时候用 npkill？" : "When to use npkill"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                {isZh
                  ? "如果你在无图形界面的远程 Linux 服务器上，只想临时通过 npx npkill 快速清掉当前目录下的 node_modules，CLI 工具非常轻便。"
                  : "If you are SSH'd into a headless Linux box and just want a quick npx npkill pass over a single folder of node_modules, a pure CLI tool is hard to beat."}
              </p>
            </div>

            <div className="rounded-2xl border border-indigo-300 dark:border-indigo-500/40 bg-indigo-50/40 dark:bg-indigo-500/10 p-6">
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
                {isZh ? "什么时候选 RepoOtter？" : "When to choose RepoOtter"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
                {isZh
                  ? "当你本机同时有 Node、Go、Rust、Python、Java、iOS 等几十上百个仓库，想一次看清源码/依赖/缓存/AI模型占用，并带 Git 安全护栏可逆瘦身、顺手 Cmd+K 直达 IDE 时。"
                  : "When your machine holds dozens of polyglot repos (Node, Go, Rust, Python, Java, iOS) and you want engineering-aware Treemaps, safe Trash cleanup with Git guards, global cache audits, and a Cmd+K launcher."}
              </p>
            </div>
          </section>

          {/* CTA */}
          <section className="rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/40 dark:bg-indigo-500/10 p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {isZh ? "免费试用开源桌面版 RepoOtter" : "Try open-source RepoOtter for free"}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
                {isZh
                  ? "支持 macOS（Apple Silicon / Intel）、Windows（x64 / ARM64）与 Linux。"
                  : "Available for macOS (Apple Silicon / Intel), Windows (x64 / ARM64), and Linux."}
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
                to={lp("/clean-dev-cache")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-zinc-200 hover:border-indigo-400 transition-colors"
              >
                <span>{isZh ? "开发缓存清理指南" : "Dev Cache Guide"}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
