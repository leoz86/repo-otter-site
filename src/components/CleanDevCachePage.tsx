import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ShieldCheck,
  Terminal,
  Trash2,
} from "lucide-react";
import { useI18n } from "../i18n";
import { useToast } from "../lib/toast";

const PROJECT_CLEANABLE = [
  {
    dir: "node_modules",
    eco: "Node.js / Frontend",
    manifest: "package.json",
    typical: "200 MB – 2.5 GB",
    zhNote: "最常见的磁盘杀手，删除后执行 npm/pnpm/bun install 即可秒级重建",
    enNote: "Top developer disk hog; safely rebuilt anytime with npm / pnpm / bun install",
  },
  {
    dir: "target",
    eco: "Rust / Maven",
    manifest: "Cargo.toml / pom.xml",
    typical: "500 MB – 6 GB",
    zhNote: "Rust 调试与发布编译中间产物，旧项目极易累积数 GB",
    enNote: "Rust & Maven build artifacts; idle Rust projects routinely hold multi-GB target/ dirs",
  },
  {
    dir: ".venv / venv",
    eco: "Python",
    manifest: "pyproject.toml / requirements.txt",
    typical: "150 MB – 3 GB",
    zhNote: "含 PyTorch / 科学计算包的虚拟环境体积庞大，按清单校验后可安全清理",
    enNote: "Python virtualenvs with ML or scientific packages; manifest-verified before trashing",
  },
  {
    dir: ".next / .nuxt / .turbo",
    eco: "Web Frameworks",
    manifest: "package.json",
    typical: "80 MB – 1.2 GB",
    zhNote: "构建缓存与增量打包目录，重新 dev / build 自动生成",
    enNote: "Framework build and bundler caches regenerated automatically on next dev/build",
  },
  {
    dir: "Pods / DerivedData",
    eco: "iOS / macOS / Xcode",
    manifest: "Podfile / *.xcodeproj",
    typical: "300 MB – 15 GB",
    zhNote: "CocoaPods 依赖与 Xcode 索引构建缓存，macOS 磁盘告急的首要排查项",
    enNote: "CocoaPods and Xcode index/build caches—the #1 macOS developer storage culprit",
  },
  {
    dir: ".gradle",
    eco: "Java / Kotlin / Android",
    manifest: "build.gradle / settings.gradle",
    typical: "100 MB – 2 GB",
    zhNote: "项目级 Gradle 构建缓存，可随时重新同步恢复",
    enNote: "Project-local Gradle caches safely regenerated on the next Gradle sync",
  },
];

const SYSTEM_CACHE_COMMANDS = [
  {
    name: "Xcode DerivedData",
    path: "~/Library/Developer/Xcode/DerivedData",
    cmd: "rm -rf ~/Library/Developer/Xcode/DerivedData/*",
    trashable: true,
    zhDesc: "Xcode 索引、预览与中间构建产物，RepoOtter 支持确认后直接移入废纸篓",
    enDesc: "Xcode indexes and intermediate builds; directly trashable in RepoOtter with confirmation",
  },
  {
    name: "npm Cache",
    path: "~/.npm",
    cmd: "npm cache clean --force",
    trashable: false,
    zhDesc: "npm 下载压缩包与元数据缓存，推荐使用官方命令安全清理",
    enDesc: "npm tarball and metadata cache; best pruned via official CLI",
  },
  {
    name: "pnpm Store",
    path: "~/.pnpm-store",
    cmd: "pnpm store prune",
    trashable: false,
    zhDesc: "移除不再被任何项目硬链接引用的孤儿包，绝不破坏现有项目",
    enDesc: "Prunes unreferenced packages from the content-addressable store safely",
  },
  {
    name: "Go Module Cache",
    path: "~/go/pkg/mod",
    cmd: "go clean -modcache",
    trashable: false,
    zhDesc: "跨项目共享的 Go 模块缓存，一键复制官方命令按需释放",
    enDesc: "Shared Go module download cache across all repositories",
  },
  {
    name: "Gradle Global Cache",
    path: "~/.gradle/caches",
    cmd: "rm -rf ~/.gradle/caches/build-cache-*",
    trashable: false,
    zhDesc: "Android / JVM 全局构建缓存，跨版本升级后常残留数 GB 历史依赖",
    enDesc: "Global JVM/Android dependency & build caches that accumulate across Gradle versions",
  },
  {
    name: "Homebrew Cache",
    path: "~/Library/Caches/Homebrew",
    cmd: "brew cleanup -s",
    trashable: false,
    zhDesc: "已安装或旧版 Formula / Cask 的下载包残留",
    enDesc: "Old Homebrew formula and cask download archives on macOS",
  },
  {
    name: "pip / uv Cache",
    path: "~/.cache/pip · ~/.cache/uv",
    cmd: "pip cache purge && uv cache clean",
    trashable: false,
    zhDesc: "Python wheel 与源码包下载缓存",
    enDesc: "Cached Python wheels and source distributions",
  },
  {
    name: "Cargo Registry",
    path: "~/.cargo/registry",
    cmd: "cargo cache -a",
    trashable: false,
    zhDesc: "Rust crates.io 索引与源码缓存",
    enDesc: "Rust crates.io downloaded archives and extracted sources",
  },
];

export function CleanDevCachePage() {
  const { lang, lp, t } = useI18n();
  const { copyText } = useToast();
  const isZh = lang === "zh";
  const [copiedCmd, setCopiedCmd] = useState<string | null>(null);

  const handleCopy = (cmd: string) => {
    copyText(cmd);
    setCopiedCmd(cmd);
    window.setTimeout(() => setCopiedCmd((cur) => (cur === cmd ? null : cur)), 1500);
  };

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
          <span className="text-xs font-mono font-bold tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
            DEVELOPER CACHE &amp; DEPENDENCY CLEANER
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
            {isZh
              ? "安全清理 node_modules、Xcode DerivedData 与开发缓存"
              : "Safely Clean node_modules, Xcode DerivedData & Dev Caches"}
          </h1>
          <p className="mt-4 text-sm sm:text-base leading-7 text-slate-600 dark:text-zinc-400 max-w-3xl">
            {isZh
              ? "Mac / Windows 硬盘动辄被旧项目的 node_modules、Rust target、Python .venv、Gradle、npm、Go 缓存和 Xcode DerivedData 吃掉几十上百 GB。RepoOtter 通过「清单佐证 + Git 跟踪只读拦截 + 可逆移入系统废纸篓」，帮你零风险一键瘦身。"
              : "Idle projects and global package caches quietly eat 20–100+ GB in node_modules, Rust target/, Python .venv, Xcode DerivedData, Gradle, npm, and Go caches. RepoOtter validates manifests and git-tracked files read-only before moving items reversibly to your OS Trash."}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to={lp("/#download")}
              className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors"
            >
              <Download size={15} />
              <span>{isZh ? "免费下载 RepoOtter 桌面端" : "Download RepoOtter Free"}</span>
            </Link>
            <Link
              to={lp("/vs/npkill-wiztree")}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-zinc-200 hover:border-indigo-400 transition-colors"
            >
              <span>{isZh ? "对比 npkill / WizTree / DaisyDisk" : "Compare vs npkill & WizTree"}</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="mt-10 space-y-10">
          {/* Section 1: Green-light safety mechanism */}
          <section className="rounded-2xl border border-emerald-200/90 dark:border-emerald-500/25 bg-white dark:bg-[#121216] p-6 sm:p-7">
            <div className="flex items-center gap-2.5 mb-3">
              <ShieldCheck size={18} className="text-emerald-500" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {isZh
                  ? "为什么用 RepoOtter 清理比 rm -rf 更安全？"
                  : "Why RepoOtter Cleanup Is Safer Than Blind rm -rf"}
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-5">
              {isZh
                ? "普通清理脚本仅按目录名匹配删除，极易误删名为 build、out、packages 或 env 的业务源码目录。RepoOtter 在执行任何清理前强制通过四道防线："
                : "Ad-hoc scripts match folder names blindly and risk deleting real source code inside folders like build/, out/, packages/, or env/. RepoOtter enforces four safety gates:"}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              {(isZh
                ? [
                    {
                      title: "1. 独立安全白名单",
                      desc: "清理白名单与统计分类表物理隔离，明确排除 packages / build / bin / out / env 等多义目录名。",
                    },
                    {
                      title: "2. 工程清单佐证",
                      desc: "只有项目根存在对应清单（如 package.json、Cargo.toml、pyproject.toml）时，才允许对应依赖目录进入清理列表。",
                    },
                    {
                      title: "3. Git 跟踪文件只读拦截",
                      desc: "纯 Go 只读检查 .git/index：如果目标目录内存在被 Git 跟踪的文件，直接拦截拒绝清理。",
                    },
                    {
                      title: "4. 二次确认 + 移入系统废纸篓",
                      desc: "绝不执行永久删除（rm -rf），所有选中目录经确认后移入系统废纸篓/回收站，随时可还原。",
                    },
                  ]
                : [
                    {
                      title: "1. Isolated Cleanup Whitelist",
                      desc: "Maintains a strict cleanup whitelist separate from display categories, excluding ambiguous names like packages/, build/, bin/, out/, and env/.",
                    },
                    {
                      title: "2. Manifest Corroboration",
                      desc: "A folder like target/ or .venv/ is only marked cleanable when its matching manifest (Cargo.toml, pyproject.toml, etc.) exists in the project.",
                    },
                    {
                      title: "3. Read-Only Git-Tracked Guard",
                      desc: "Inspects .git/index read-only; if any file inside the candidate directory is tracked by Git, RepoOtter blocks cleanup automatically.",
                    },
                    {
                      title: "4. Explicit Confirmation + OS Trash",
                      desc: "Never runs permanent deletion. Every item moves reversibly to macOS Trash, Windows Recycle Bin, or Linux Trash after confirmation.",
                    },
                  ]
              ).map((gate) => (
                <div
                  key={gate.title}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/70 border border-slate-200/80 dark:border-zinc-800"
                >
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-1">
                    <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
                    <span>{gate.title}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {gate.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Section 2: Project-level cleanable directories table */}
          <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 sm:p-7">
            <div className="flex items-center gap-2.5 mb-2">
              <Trash2 size={18} className="text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {isZh
                  ? "常见项目级可重建目录（绿灯废纸篓清理）"
                  : "Project-Level Regeneratable Folders (Green-Light Trash Cleanup)"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mb-5">
              {isZh
                ? "按最后提交/修改时间自动标注「长期未动」的冷项目依赖，优先清理闲置 180 天以上的目录。"
                : "Automatically tags stale projects by last Git commit or file modification so you can reclaim space from 180+ day idle repos first."}
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 font-mono text-xs">
                    <th className="py-2.5 pr-4">{isZh ? "目录名" : "Directory"}</th>
                    <th className="py-2.5 pr-4">{isZh ? "技术生态" : "Ecosystem"}</th>
                    <th className="py-2.5 pr-4">{isZh ? "校验清单" : "Verified By"}</th>
                    <th className="py-2.5 pr-4">{isZh ? "常见占用" : "Typical Size"}</th>
                    <th className="py-2.5">{isZh ? "说明" : "Notes"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/80 text-slate-700 dark:text-zinc-300">
                  {PROJECT_CLEANABLE.map((row) => (
                    <tr key={row.dir}>
                      <td className="py-3 pr-4 font-mono font-bold text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                        {row.dir}
                      </td>
                      <td className="py-3 pr-4 whitespace-nowrap">{row.eco}</td>
                      <td className="py-3 pr-4 font-mono text-xs text-slate-500 dark:text-zinc-400 whitespace-nowrap">
                        {row.manifest}
                      </td>
                      <td className="py-3 pr-4 font-mono whitespace-nowrap">{row.typical}</td>
                      <td className="py-3 leading-relaxed">{isZh ? row.zhNote : row.enNote}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 3: System-wide dev caches CLI cheat sheet */}
          <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 sm:p-7">
            <div className="flex items-center gap-2.5 mb-2">
              <Terminal size={18} className="text-amber-500" />
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {isZh
                  ? "整机开发缓存占用与官方 CLI 清理命令速查"
                  : "Machine-Wide Dev Caches & Official CLI Clean Commands"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mb-5">
              {isZh
                ? "对于 npm、pnpm、Go、Gradle、Cargo、Homebrew 等全局缓存，直接删文件夹容易破坏包管理器索引。RepoOtter 帮你统计每个缓存的精确体积，并提供一键复制官方清理命令（Xcode DerivedData 支持直接移入废纸篓）。"
                : "Deleting package-manager caches manually can corrupt internal metadata. RepoOtter measures every global cache automatically and gives you 1-click official prune commands (plus direct Trash support for Xcode DerivedData)."}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SYSTEM_CACHE_COMMANDS.map((item) => (
                <div
                  key={item.name}
                  className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/70 border border-slate-200/80 dark:border-zinc-800 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        {item.name}
                      </span>
                      {item.trashable && (
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 font-mono text-[10px]">
                          {isZh ? "支持废纸篓" : "Trashable"}
                        </span>
                      )}
                    </div>
                    <div className="font-mono text-[11px] text-slate-400 dark:text-zinc-500 mb-1.5">
                      {item.path}
                    </div>
                    <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                      {isZh ? item.zhDesc : item.enDesc}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-2 px-2.5 py-2 rounded-lg bg-white dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 font-mono text-xs text-indigo-600 dark:text-indigo-300">
                    <code className="truncate">$ {item.cmd}</code>
                    <button
                      type="button"
                      onClick={() => handleCopy(item.cmd)}
                      className="inline-flex items-center gap-1 shrink-0 text-[11px] text-slate-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-300 cursor-pointer"
                    >
                      {copiedCmd === item.cmd ? (
                        <Check size={12} className="text-emerald-500" />
                      ) : (
                        <Copy size={12} />
                      )}
                      <span>{t("copyBtn")}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Bottom CTA & cross links */}
          <section className="rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/40 dark:bg-indigo-500/10 p-6 sm:p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {isZh
                  ? "几秒钟扫清全盘开发缓存，释放几十 GB 空间"
                  : "Audit and reclaim gigabytes of developer caches in seconds"}
              </h2>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
                {isZh
                  ? "100% 离线开源（GPL-3.0），支持 macOS、Windows 与 Linux。"
                  : "100% offline & open-source (GPL-3.0) for macOS, Windows, and Linux."}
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
                to={lp("/disk-space-analyzer")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-zinc-200 hover:border-indigo-400 transition-colors"
              >
                <span>{isZh ? "Treemap 空间分析" : "Treemap Space Analyzer"}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
