import { useState } from "react";
import { Maximize2, X } from "lucide-react";
import { useI18n } from "../i18n";

interface Shot {
  id: string;
  src: string;
  labelZh: string;
  labelEn: string;
  captionZh: string;
  captionEn: string;
}

const SHOTS: Shot[] = [
  {
    id: "list",
    src: "/images/app-list-v5.webp",
    labelZh: "项目台账与体检",
    labelEn: "Projects & Health",
    captionZh:
      "一处掌握所有本地仓库：空间构成条、只读工程体检（Git 邮箱、未跟踪文件、本地 .env 提醒）、置顶、备注与单项目即时刷新。",
    captionEn:
      "Full local inventory: space breakdown bars, read-only engineering health (git email, untracked files, local .env reminders), pins, notes, and instant refresh.",
  },
  {
    id: "reclaim",
    src: "/images/app-reclaim-v5.webp",
    labelZh: "绿灯安全清理",
    labelEn: "Safe Trash Cleanup",
    captionZh:
      "筛选久未动过项目的可重建目录（node_modules、target、.next、.venv 等），经清单佐证与 Git 跟踪文件拦截后可逆移入系统废纸篓。",
    captionEn:
      "Filter stale regeneratable folders (node_modules, target, .next, .venv) verified by manifest & git-tracked gates, then move safely to Trash.",
  },
  {
    id: "cleanup",
    src: "/images/app-cleanup-v5.webp",
    labelZh: "系统缓存清理",
    labelEn: "Machine Caches",
    captionZh:
      "整机包管理器缓存一目了然：提供打开目录、一键复制官方 CLI 清理命令（go clean / pnpm store prune / brew cleanup）与 DerivedData 移入废纸篓。",
    captionEn:
      "Machine-wide package caches with reveal-in-folder, 1-click official CLI clean commands, and Trash support for ephemeral caches like DerivedData.",
  },
  {
    id: "palette",
    src: "/images/app-palette-v5.webp",
    labelZh: "Cmd+K 命令面板",
    labelEn: "Cmd+K Palette",
    captionZh:
      "随时 Cmd/Ctrl+K 呼出快速定位：支持 dep:、email:、has:env、is:worktree 筛选，Enter 进默认编辑器、Shift+Enter 进默认终端。",
    captionEn:
      "Press Cmd/Ctrl+K anytime to jump across repos with dep:, email:, has:env, and is:worktree filters—Enter for editor, Shift+Enter for terminal.",
  },
  {
    id: "openwith",
    src: "/images/app-openwith-v5.webp",
    labelZh: "IDE 与终端直达",
    labelEn: "IDEs & Terminals",
    captionZh:
      "自动探测本机已装 IDE 与终端（Cursor / VS Code / Zed / JetBrains / Ghostty / iTerm2 / Warp），支持自定义命令模板与星标默认项。",
    captionEn:
      "Auto-detects installed IDEs and terminals with custom command templates and starred default editor/terminal pinning.",
  },
  {
    id: "deps",
    src: "/images/app-deps-v5.webp",
    labelZh: "依赖占用与反查",
    labelEn: "Dependency Lookup",
    captionZh:
      "拆解项目依赖目录占用并索引直接依赖包，点击任意包名即可反查本机所有使用该包的项目。",
    captionEn:
      "Breaks down dependency folders and indexes direct packages—click any package to find every local project using it.",
  },
  {
    id: "space",
    src: "/images/app-space-root-v5.webp",
    labelZh: "Treemap 空间透视",
    labelEn: "Treemap X-Ray",
    captionZh:
      "交互式目录 Treemap 与 Top 15 占用排行并排展示，支持逐层下钻到目录、分类与语言维度。",
    captionEn:
      "Interactive Treemap alongside Top 15 rankings—drill down by directory, category, or language.",
  },
  {
    id: "backup",
    src: "/images/app-backup-v5.webp",
    labelZh: "备份与换机迁移",
    labelEn: "Backup & Migration",
    captionZh:
      "一键导出/导入标签、规则、备注与排除目录配置，并可生成 Markdown / CSV 清单或换机批量 git clone 脚本。",
    captionEn:
      "Export/import tags, rules, notes, and excludes as JSON, or generate Markdown/CSV inventories and a migration git clone script.",
  },
];

export function AppShowcase() {
  const { lang } = useI18n();
  const [activeId, setActiveId] = useState<string>("list");
  const [zoomed, setZoomed] = useState(false);

  const active = SHOTS.find((s) => s.id === activeId) ?? SHOTS[0]!;

  return (
    <div id="preview" className="max-w-6xl mx-auto text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-400">
          <span className="px-2 py-0.5 rounded bg-indigo-600 dark:bg-indigo-500 text-white font-semibold">
            REAL APP SCREENSHOTS
          </span>
          <span>
            {lang === "zh"
              ? "真实桌面端界面截图 · 点击下方页签切换不同场景"
              : "Real desktop screenshots · Switch tabs below to explore workflows"}
          </span>
        </div>
        <button
          type="button"
          onClick={() => setZoomed(true)}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400 cursor-pointer"
        >
          <Maximize2 size={12} />
          <span>{lang === "zh" ? "放大查看" : "Zoom"}</span>
        </button>
      </div>

      {/* 场景切换胶囊 */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {SHOTS.map((shot) => {
          const isCurrent = shot.id === active.id;
          return (
            <button
              type="button"
              key={shot.id}
              onClick={() => setActiveId(shot.id)}
              className={
                isCurrent
                  ? "px-3 py-1.5 rounded-xl text-xs font-semibold bg-indigo-600 text-white shadow-xs transition-all cursor-pointer"
                  : "px-3 py-1.5 rounded-xl text-xs font-medium bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 border border-slate-200 dark:border-zinc-800 hover:border-indigo-400 hover:text-slate-900 dark:hover:text-zinc-100 transition-all cursor-pointer"
              }
            >
              {lang === "zh" ? shot.labelZh : shot.labelEn}
            </button>
          );
        })}
      </div>

      {/* 真实窗口展示框 */}
      <div className="rounded-2xl overflow-hidden border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] app-window-shadow">
        <button
          type="button"
          onClick={() => setZoomed(true)}
          className="block w-full cursor-zoom-in overflow-hidden bg-slate-50 dark:bg-zinc-950"
        >
          <img
            src={active.src}
            alt={lang === "zh" ? active.labelZh : active.labelEn}
            className="w-full h-auto block"
          />
        </button>
        <div className="px-5 py-3.5 border-t border-slate-200/80 dark:border-zinc-800 bg-slate-50/80 dark:bg-[#141720] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <p className="text-xs sm:text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
            {lang === "zh" ? active.captionZh : active.captionEn}
          </p>
          <span className="text-[11px] font-mono text-slate-400 dark:text-zinc-500 shrink-0">
            {SHOTS.findIndex((s) => s.id === active.id) + 1} / {SHOTS.length}
          </span>
        </div>
      </div>

      {/* 全屏放大灯箱 */}
      {zoomed && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-8"
          onClick={() => setZoomed(false)}
        >
          <div
            className="relative max-w-6xl w-full rounded-2xl overflow-hidden border border-zinc-700 bg-zinc-950 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomed(false)}
              className="absolute top-3 right-3 z-10 p-2 rounded-full bg-black/60 text-white hover:bg-black/80 cursor-pointer"
              aria-label="Close"
            >
              <X size={16} />
            </button>
            <img
              src={active.src}
              alt={lang === "zh" ? active.labelZh : active.labelEn}
              className="w-full h-auto block"
            />
          </div>
        </div>
      )}
    </div>
  );
}
