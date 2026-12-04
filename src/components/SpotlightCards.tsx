import { useI18n } from "../i18n";
import { useToast } from "../lib/toast";

export function SpotlightCards() {
  const { t } = useI18n();
  const { showToast } = useToast();

  return (
    <section
      id="xray"
      className="py-20 sm:py-28 bg-white dark:bg-[#0C0C0F] border-t border-slate-200/80 dark:border-zinc-800/80 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-14">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            WHY REPOOTTER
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

        {/* 2x2 宏观特写 Bento 网格 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 特写卡片 1：项目空间四色构成条 */}
          <div className="spotlight-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 text-amber-700 border border-amber-200 dark:bg-amber-500/10 dark:text-amber-300 dark:border-amber-500/25 text-xs font-mono font-semibold mb-4">
                DISK COMPOSITION X-RAY
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {t("card1Title")}
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-6">
                {t("card1Desc")}
              </p>
            </div>

            {/* 放大特写 UI 卡片：还原 aurora-web 空间明细 */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 dark:bg-zinc-900/90 dark:border-zinc-800">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono font-bold text-sm text-slate-900 dark:text-white">
                  aurora-web
                </span>
                <span className="font-mono text-xs font-semibold text-slate-500 dark:text-zinc-400">
                  总计 795 MB · 9,800 文件
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-zinc-800 overflow-hidden flex gap-0.5 mb-3.5">
                <div className="bg-blue-500 h-full" style={{ width: "4%" }} title="源代码 18.0 MB" />
                <div className="bg-amber-500 h-full" style={{ width: "53%" }} title="依赖 420 MB" />
                <div
                  className="bg-slate-400 dark:bg-zinc-500 h-full"
                  style={{ width: "32%" }}
                  title="构建产物 260 MB"
                />
                <div className="bg-purple-500 h-full" style={{ width: "11%" }} title="版本库 92.0 MB" />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
                <div className="p-2 rounded-lg bg-white border border-slate-200/80 dark:bg-zinc-950 dark:border-zinc-800">
                  <div className="flex items-center gap-1.5 text-slate-500 dark:text-zinc-400 text-[11px]">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    源代码
                  </div>
                  <div className="font-bold text-slate-900 dark:text-zinc-100 mt-0.5">18.0 MB</div>
                </div>
                <div className="p-2 rounded-lg bg-white border border-slate-200/80 dark:bg-zinc-950 dark:border-zinc-800">
                  <div className="flex items-center gap-1.5 text-slate-500 dark:text-zinc-400 text-[11px]">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    依赖
                  </div>
                  <div className="font-bold text-amber-600 dark:text-amber-400 mt-0.5">420 MB</div>
                </div>
                <div className="p-2 rounded-lg bg-white border border-slate-200/80 dark:bg-zinc-950 dark:border-zinc-800">
                  <div className="flex items-center gap-1.5 text-slate-500 dark:text-zinc-400 text-[11px]">
                    <span className="w-2 h-2 rounded-full bg-slate-400" />
                    构建产物
                  </div>
                  <div className="font-bold text-slate-800 dark:text-zinc-200 mt-0.5">260 MB</div>
                </div>
                <div className="p-2 rounded-lg bg-white border border-slate-200/80 dark:bg-zinc-950 dark:border-zinc-800">
                  <div className="flex items-center gap-1.5 text-slate-500 dark:text-zinc-400 text-[11px]">
                    <span className="w-2 h-2 rounded-full bg-purple-500" />
                    版本库
                  </div>
                  <div className="font-bold text-slate-800 dark:text-zinc-200 mt-0.5">92.0 MB</div>
                </div>
              </div>
            </div>
          </div>

          {/* 特写卡片 2：自动标签规则引擎 */}
          <div className="spotlight-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/25 text-xs font-mono font-semibold mb-4">
                ZERO-MAINTENANCE RULES
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {t("card2Title")}
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-6">
                {t("card2DescPrefix")}
                <code className="font-mono text-xs bg-slate-100 dark:bg-zinc-800 dark:text-zinc-200 px-1 py-0.5 rounded">
                  acme
                </code>
                {t("card2DescSuffix")}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 dark:bg-zinc-900/90 dark:border-zinc-800 space-y-2.5">
              <div className="p-3 rounded-lg bg-white border border-slate-200 dark:bg-zinc-950 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-zinc-100">
                    <span className="text-amber-500">🏢</span> 公司项目
                    <span className="font-normal text-slate-400 dark:text-zinc-500">仓库所属用户</span>
                  </div>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 font-mono text-xs text-slate-700 dark:text-zinc-300">
                    acme
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/25 font-mono text-xs font-semibold">
                  命中 5 个项目
                </span>
              </div>

              <div className="p-3 rounded-lg bg-white border border-slate-200 dark:bg-zinc-950 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-zinc-100">
                    <span className="text-indigo-500">👤</span> 个人项目
                    <span className="font-normal text-slate-400 dark:text-zinc-500">仓库所属用户</span>
                  </div>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded bg-slate-100 dark:bg-zinc-800 font-mono text-xs text-slate-700 dark:text-zinc-300">
                    ada
                  </span>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/25 font-mono text-xs font-semibold">
                  命中 5 个项目
                </span>
              </div>

              <div className="p-3 rounded-lg bg-white border border-slate-200 dark:bg-zinc-950 dark:border-zinc-800 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-800 dark:text-zinc-100">
                    <span className="text-emerald-500">🌐</span> 开源项目
                    <span className="font-normal text-slate-400 dark:text-zinc-500">远程仓库地址</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-1 font-mono text-[11px] text-slate-600 dark:text-zinc-400">
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800">
                      github.com/vuejs
                    </span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-zinc-800">
                      github.com/rust-lang
                    </span>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/25 font-mono text-xs font-semibold shrink-0">
                  命中 2 个项目
                </span>
              </div>
            </div>
          </div>

          {/* 特写卡片 3：AI 时代“硬盘黑洞”雷达 */}
          <div className="spotlight-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/10 dark:text-rose-300 dark:border-rose-500/25 text-xs font-mono font-semibold mb-4">
                AI &amp; DUPLICATE RADAR
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {t("card3Title")}
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-6">
                {t("card3DescPrefix")}
                <code className="font-mono text-xs bg-slate-100 dark:bg-zinc-800 dark:text-zinc-200 px-1 py-0.5 rounded">
                  qwen3-8b.gguf
                </code>
                {t("card3DescSuffix")}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 dark:bg-zinc-900/90 dark:border-zinc-800 space-y-2.5 font-mono text-xs">
              <div className="p-3 rounded-lg bg-white border border-rose-200 dark:bg-zinc-950 dark:border-rose-500/30 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
                    <span>qwen3-8b.gguf</span>
                    <span className="px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300 text-[10px]">
                      超大单文件
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 dark:text-zinc-500 truncate mt-0.5">
                    /Users/ada/Workspace/aurora-lab/qwen3-8b.gguf
                  </div>
                </div>
                <span className="font-bold text-rose-600 dark:text-rose-400 shrink-0">3.00 GB</span>
              </div>

              <div className="p-3 rounded-lg bg-white border border-slate-200 dark:bg-zinc-950 dark:border-zinc-800 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 dark:text-zinc-100 flex items-center gap-2">
                    <span>aurora-web</span>
                    <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300 text-[10px]">
                      2 份重复仓库
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400 dark:text-zinc-500 truncate mt-0.5">
                    同时存在于 Workspace 与 Archive 目录
                  </div>
                </div>
                <span className="font-bold text-amber-600 dark:text-amber-400 shrink-0">709 MB</span>
              </div>
            </div>
          </div>

          {/* 特写卡片 4：一秒唤起本机 IDE 与终端 */}
          <div className="spotlight-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-300 dark:border-emerald-500/25 text-xs font-mono font-semibold mb-4">
                INSTANT LAUNCHER
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                {t("card4Title")}
              </h3>
              <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-6">
                {t("card4Desc")}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/90 dark:bg-zinc-900/90 dark:border-zinc-800">
              <div className="bg-white dark:bg-zinc-950 rounded-xl border border-slate-200 dark:border-zinc-800 shadow-sm divide-y divide-slate-100 dark:divide-zinc-800/80 text-xs">
                <button
                  type="button"
                  onClick={() => showToast("已执行: code /Users/ada/Workspace/aurora-web")}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between hover:bg-indigo-50/60 dark:hover:bg-indigo-500/10 transition-colors cursor-pointer"
                >
                  <span className="font-semibold text-slate-800 dark:text-zinc-100 flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    Visual Studio Code
                  </span>
                  <span className="font-mono text-slate-400 dark:text-zinc-500">code</span>
                </button>
                <button
                  type="button"
                  onClick={() => showToast("已执行: cursor /Users/ada/Workspace/aurora-web")}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between hover:bg-indigo-50/60 dark:hover:bg-indigo-500/10 transition-colors cursor-pointer"
                >
                  <span className="font-semibold text-slate-800 dark:text-zinc-100 flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-500" />
                    Cursor
                  </span>
                  <span className="font-mono text-slate-400 dark:text-zinc-500">cursor</span>
                </button>
                <button
                  type="button"
                  onClick={() => showToast("已执行: open -a Xcode /Users/ada/Workspace/aurora-web")}
                  className="w-full px-3.5 py-2.5 flex items-center justify-between hover:bg-indigo-50/60 dark:hover:bg-indigo-500/10 transition-colors cursor-pointer"
                >
                  <span className="font-semibold text-slate-800 dark:text-zinc-100 flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-sky-500" />
                    Xcode
                  </span>
                  <span className="font-mono text-slate-400 dark:text-zinc-500">open -a Xcode</span>
                </button>
                <div className="px-3.5 py-2 flex items-center justify-between text-slate-400 dark:text-zinc-500 bg-slate-50/60 dark:bg-zinc-900/50 rounded-b-xl">
                  <span className="flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-zinc-700" />
                    Zed / IntelliJ IDEA / JetBrains
                  </span>
                  <span className="font-mono text-[11px]">自动探测</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
