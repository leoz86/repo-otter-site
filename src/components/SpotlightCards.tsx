import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useI18n } from "../i18n";

export function SpotlightCards() {
  const { lang, lp, t } = useI18n();
  const isZh = lang === "zh";

  return (
    <section
      id="xray"
      className="py-20 sm:py-28 bg-white dark:bg-[#0C0C0F] border-t border-slate-200/80 dark:border-zinc-800/80 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            CORE CAPABILITIES
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t("spotHeadingLine1")}
            <br className="hidden sm:inline" />
            {t("spotHeadingLine2")}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-zinc-400 text-sm sm:text-base">
            {t("spotSub")}
          </p>
        </div>

        {/* 2x2 Bento 网格 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 卡片 1：绿灯安全清理 */}
          <div className="spotlight-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/25 text-xs font-mono font-semibold mb-4">
                GREEN-LIGHT TRASH CLEANUP
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {t("card1Title")}
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-6">
                {t("card1Desc")}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 dark:bg-zinc-900/90 dark:border-zinc-800 space-y-2 font-mono text-xs">
              {[
                { name: "aurora-web", dir: "node_modules", badge: isZh ? "278 天未动" : "278d idle", size: "390 MB" },
                { name: "rustlings", dir: "target", badge: isZh ? "596 天未动" : "596d idle", size: "380 MB" },
                { name: "old-etl", dir: ".venv", badge: isZh ? "697 天未动" : "697d idle", size: "185 MB" },
              ].map((row) => (
                <div
                  key={`${row.name}-${row.dir}`}
                  className="p-2.5 rounded-lg bg-white border border-slate-200 dark:bg-zinc-950 dark:border-zinc-800 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-3.5 h-3.5 rounded bg-indigo-600 text-white flex items-center justify-center text-[9px] shrink-0">
                      ✓
                    </span>
                    <span className="font-bold text-slate-900 dark:text-zinc-100 truncate">
                      {row.name}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 text-slate-600 dark:text-zinc-300 text-[10px]">
                      {row.dir}
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300 text-[10px] shrink-0">
                      {row.badge}
                    </span>
                  </div>
                  <span className="font-bold text-slate-800 dark:text-zinc-200 shrink-0">
                    {row.size}
                  </span>
                </div>
              ))}
              <div className="pt-1 flex items-center justify-between text-[11px] text-emerald-600 dark:text-emerald-400">
                <span>
                  {isZh
                    ? "✓ 已通过清单佐证 · 0 个 Git 跟踪文件"
                    : "✓ Manifest verified · 0 git-tracked files"}
                </span>
                <span className="font-bold">{isZh ? "移入系统废纸篓" : "Move to OS Trash"}</span>
              </div>
            </div>
          </div>

          {/* 卡片 2：黄灯系统缓存 + Worktree 识别 */}
          <div className="spotlight-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/25 text-xs font-mono font-semibold mb-4">
                MACHINE CACHES &amp; WORKTREES
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {t("card2Title")}
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-6">
                {t("card2DescPrefix")}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 dark:bg-zinc-900/90 dark:border-zinc-800 space-y-2 font-mono text-xs">
              <div className="p-2.5 rounded-lg bg-white border border-slate-200 dark:bg-zinc-950 dark:border-zinc-800 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 dark:text-zinc-100">Go Module Cache</div>
                  <div className="text-[11px] text-indigo-600 dark:text-indigo-400 truncate">
                    $ go clean -modcache
                  </div>
                </div>
                <span className="font-bold text-slate-700 dark:text-zinc-300 shrink-0">820 MB</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-slate-200 dark:bg-zinc-950 dark:border-zinc-800 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 dark:text-zinc-100">pnpm Store</div>
                  <div className="text-[11px] text-indigo-600 dark:text-indigo-400 truncate">
                    $ pnpm store prune
                  </div>
                </div>
                <span className="font-bold text-slate-700 dark:text-zinc-300 shrink-0">648 MB</span>
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-violet-200 dark:bg-zinc-950 dark:border-violet-500/30 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="font-bold text-slate-900 dark:text-zinc-100 truncate">
                    aurora-web-wt-auth
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300 text-[10px]">
                    Worktree
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 dark:text-zinc-400 shrink-0">
                  {isZh ? "自动排除重复克隆" : "Excluded from dupes"}
                </span>
              </div>
            </div>
          </div>

          {/* 卡片 3：Cmd+K 命令面板 + IDE / 终端 / 自定义打开方式 */}
          <div className="spotlight-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/25 text-xs font-mono font-semibold mb-4">
                CMD+K &amp; INSTANT LAUNCHER
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {t("card3Title")}
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-6">
                {t("card3DescPrefix")}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 dark:bg-zinc-900/90 dark:border-zinc-800 space-y-2 text-xs">
              <div className="px-3 py-2 rounded-lg bg-white border border-indigo-300 dark:bg-zinc-950 dark:border-indigo-500/40 flex items-center justify-between font-mono">
                <span className="text-slate-600 dark:text-zinc-300">dep:zod has:env</span>
                <span className="px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 text-[10px]">
                  ⌘K
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                <div className="p-2.5 rounded-lg bg-white border border-slate-200 dark:bg-zinc-950 dark:border-zinc-800">
                  <div className="text-slate-400 dark:text-zinc-500 text-[10px] mb-1">
                    {isZh ? "默认编辑器 (Enter)" : "Default Editor (Enter)"}
                  </div>
                  <div className="font-bold text-slate-900 dark:text-zinc-100">Cursor ★</div>
                </div>
                <div className="p-2.5 rounded-lg bg-white border border-slate-200 dark:bg-zinc-950 dark:border-zinc-800">
                  <div className="text-slate-400 dark:text-zinc-500 text-[10px] mb-1">
                    {isZh ? "默认终端 (Shift+Enter)" : "Default Terminal (Shift+Enter)"}
                  </div>
                  <div className="font-bold text-slate-900 dark:text-zinc-100">Ghostty ★</div>
                </div>
              </div>
            </div>
          </div>

          {/* 卡片 4：依赖反查、工程体检与换机迁移 */}
          <div className="spotlight-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/25 text-xs font-mono font-semibold mb-4">
                ENGINEERING HEALTH &amp; MIGRATION
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {t("card4Title")}
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-6">
                {t("card4Desc")}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 dark:bg-zinc-900/90 dark:border-zinc-800 space-y-2.5 font-mono text-xs">
              <div className="flex flex-wrap gap-1.5">
                {["dep:next", "dep:tailwindcss", "email:ada@acme.io", "has:env", "is:worktree"].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="px-2 py-1 rounded-md bg-white border border-slate-200 dark:bg-zinc-950 dark:border-zinc-800 text-indigo-600 dark:text-indigo-300 text-[11px]"
                    >
                      {chip}
                    </span>
                  ),
                )}
              </div>
              <div className="p-2.5 rounded-lg bg-white border border-slate-200 dark:bg-zinc-950 dark:border-zinc-800 text-[11px] text-slate-600 dark:text-zinc-400 flex items-center justify-between gap-2">
                <span>
                  {isZh
                    ? "一键导出 JSON 配置 / Markdown / CSV / 换机 clone 脚本"
                    : "Export JSON config / Markdown / CSV / migration clone script"}
                </span>
                <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300 text-[10px] shrink-0">
                  .sh
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 专题指南内链入口（面向开发缓存清理 / Treemap 空间分析 / 工具对比） */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            to={lp("/clean-dev-cache")}
            className="group p-4 rounded-xl bg-slate-50 dark:bg-[#121216] border border-slate-200/90 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-500/60 transition-all flex items-center justify-between gap-3"
          >
            <div>
              <div className="text-[10px] font-mono font-semibold text-emerald-600 dark:text-emerald-400 uppercase mb-0.5">
                {isZh ? "清理指南" : "CLEANUP GUIDE"}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {isZh
                  ? "node_modules / Xcode / Gradle 缓存清理"
                  : "Clean node_modules & Dev Caches"}
              </div>
            </div>
            <ArrowRight size={15} className="text-slate-400 group-hover:text-indigo-500 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <Link
            to={lp("/disk-space-analyzer")}
            className="group p-4 rounded-xl bg-slate-50 dark:bg-[#121216] border border-slate-200/90 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-500/60 transition-all flex items-center justify-between gap-3"
          >
            <div>
              <div className="text-[10px] font-mono font-semibold text-indigo-600 dark:text-indigo-400 uppercase mb-0.5">
                {isZh ? "空间透视" : "TREEMAP X-RAY"}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {isZh
                  ? "开发者 Treemap 分析与重复 Git 仓库"
                  : "Treemap Analyzer & Duplicate Repos"}
              </div>
            </div>
            <ArrowRight size={15} className="text-slate-400 group-hover:text-indigo-500 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <Link
            to={lp("/vs/npkill-wiztree")}
            className="group p-4 rounded-xl bg-slate-50 dark:bg-[#121216] border border-slate-200/90 dark:border-zinc-800 hover:border-indigo-400 dark:hover:border-indigo-500/60 transition-all flex items-center justify-between gap-3"
          >
            <div>
              <div className="text-[10px] font-mono font-semibold text-amber-600 dark:text-amber-400 uppercase mb-0.5">
                {isZh ? "横向对比" : "COMPARISON"}
              </div>
              <div className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                {isZh
                  ? "RepoOtter vs npkill / WizTree / DaisyDisk"
                  : "RepoOtter vs npkill, WizTree & DaisyDisk"}
              </div>
            </div>
            <ArrowRight size={15} className="text-slate-400 group-hover:text-indigo-500 shrink-0 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
