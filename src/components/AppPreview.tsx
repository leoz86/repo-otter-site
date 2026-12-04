import { useMemo, useState } from "react";
import { useI18n } from "../i18n";
import { useTheme } from "../lib/theme";
import { useToast } from "../lib/toast";

type AppTab = "list" | "space" | "cleanup";
type FilterType = "all" | "dir" | "tag" | "eco";

interface MockProject {
  id: string;
  rank: number;
  name: string;
  dir: "Workspace" | "Archive";
  shortPath: string;
  fullPath: string;
  primaryLang: string;
  primaryLangBadgeLight: string;
  primaryLangBadgeDark: string;
  branch: string;
  tags: string[];
  categoryTag: string;
  sizeText: string;
  sizeMB: number;
  lastActive: string;
  remote: string;
  manifest: string;
  filesCount: string;
  breakdown: { src: string; deps: string; build: string; git: string; cache: string };
  ratios: { src: number; deps: number; build: number; git: number; cache: number };
  langs: { name: string; size: string; pct: number; color: string }[];
}

interface CacheItem {
  id: string;
  name: string;
  path: string;
  sizeMB: number;
  sizeText: string;
  cmd: string;
  checked: boolean;
}

const APP_PROJECTS: MockProject[] = [
  {
    id: "aurora-lab",
    rank: 1,
    name: "aurora-lab",
    dir: "Workspace",
    shortPath: "_/Workspace/aurora-lab",
    fullPath: "/Users/ada/Workspace/aurora-lab",
    primaryLang: "Python",
    primaryLangBadgeLight: "bg-sky-50 text-sky-700 border-sky-200",
    primaryLangBadgeDark: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    branch: "main",
    tags: ["Python", "PyTorch", "CUDA"],
    categoryTag: "个人项目",
    sizeText: "3.00 GB",
    sizeMB: 3000,
    lastActive: "1 年前",
    remote: "github.com/ada/aurora-lab",
    manifest: "pyproject.toml",
    filesCount: "14,210",
    breakdown: { src: "42.0 MB", deps: "2.10 GB", build: "120 MB", git: "38.0 MB", cache: "700 MB" },
    ratios: { src: 2, deps: 70, build: 4, git: 1, cache: 23 },
    langs: [
      { name: "Python", size: "38.4 MB", pct: 91, color: "bg-blue-500" },
      { name: "Shell", size: "3.6 MB", pct: 9, color: "bg-emerald-500" },
    ],
  },
  {
    id: "aurora-web",
    rank: 2,
    name: "aurora-web",
    dir: "Workspace",
    shortPath: "_/Workspace/aurora-web",
    fullPath: "/Users/ada/Workspace/aurora-web",
    primaryLang: "TypeScript",
    primaryLangBadgeLight: "bg-blue-50 text-blue-700 border-blue-200",
    primaryLangBadgeDark: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    branch: "main",
    tags: ["Node.js", "React", "Vite", "Tailwind", "Playwright"],
    categoryTag: "个人项目",
    sizeText: "795 MB",
    sizeMB: 795,
    lastActive: "今天",
    remote: "github.com/ada/aurora-web",
    manifest: "package.json",
    filesCount: "9,800",
    breakdown: { src: "18.0 MB", deps: "420 MB", build: "260 MB", git: "92.0 MB", cache: "3.00 MB" },
    ratios: { src: 4, deps: 53, build: 32, git: 11, cache: 1 },
    langs: [
      { name: "TypeScript", size: "13.0 MB", pct: 81, color: "bg-blue-500" },
      { name: "CSS", size: "3.00 MB", pct: 19, color: "bg-purple-500" },
    ],
  },
  {
    id: "aurora-web-archive",
    rank: 3,
    name: "aurora-web",
    dir: "Archive",
    shortPath: "_/Archive/aurora-web",
    fullPath: "/Users/ada/Archive/aurora-web",
    primaryLang: "TypeScript",
    primaryLangBadgeLight: "bg-blue-50 text-blue-700 border-blue-200",
    primaryLangBadgeDark: "bg-blue-500/15 text-blue-300 border-blue-500/30",
    branch: "release",
    tags: ["Node.js", "React", "Vite"],
    categoryTag: "个人项目",
    sizeText: "709 MB",
    sizeMB: 709,
    lastActive: "9 个月前",
    remote: "github.com/ada/aurora-web",
    manifest: "package.json",
    filesCount: "8,940",
    breakdown: { src: "15.2 MB", deps: "390 MB", build: "215 MB", git: "88.8 MB", cache: "0 MB" },
    ratios: { src: 3, deps: 55, build: 30, git: 12, cache: 0 },
    langs: [
      { name: "TypeScript", size: "12.1 MB", pct: 80, color: "bg-blue-500" },
      { name: "CSS", size: "3.10 MB", pct: 20, color: "bg-purple-500" },
    ],
  },
  {
    id: "cosmos-mobile",
    rank: 4,
    name: "cosmos-mobile",
    dir: "Workspace",
    shortPath: "_/Workspace/cosmos-mobile",
    fullPath: "/Users/ada/Workspace/cosmos-mobile",
    primaryLang: "Dart",
    primaryLangBadgeLight: "bg-teal-50 text-teal-700 border-teal-200",
    primaryLangBadgeDark: "bg-teal-500/15 text-teal-300 border-teal-500/30",
    branch: "develop",
    tags: ["Flutter", "Dart", "Swift"],
    categoryTag: "公司项目",
    sizeText: "667 MB",
    sizeMB: 667,
    lastActive: "9 天前",
    remote: "github.com/acme/cosmos-mobile",
    manifest: "pubspec.yaml",
    filesCount: "6,420",
    breakdown: { src: "24.5 MB", deps: "310 MB", build: "280 MB", git: "45.0 MB", cache: "7.5 MB" },
    ratios: { src: 4, deps: 46, build: 42, git: 7, cache: 1 },
    langs: [
      { name: "Dart", size: "21.0 MB", pct: 86, color: "bg-teal-500" },
      { name: "Swift", size: "3.5 MB", pct: 14, color: "bg-orange-500" },
    ],
  },
  {
    id: "aurora-api",
    rank: 5,
    name: "aurora-api",
    dir: "Workspace",
    shortPath: "_/Workspace/aurora-api",
    fullPath: "/Users/ada/Workspace/aurora-api",
    primaryLang: "Go",
    primaryLangBadgeLight: "bg-cyan-50 text-cyan-700 border-cyan-200",
    primaryLangBadgeDark: "bg-cyan-500/15 text-cyan-300 border-cyan-500/30",
    branch: "main",
    tags: ["Go", "gRPC", "Docker"],
    categoryTag: "公司项目",
    sizeText: "234 MB",
    sizeMB: 234,
    lastActive: "今天",
    remote: "github.com/acme/aurora-api",
    manifest: "go.mod",
    filesCount: "1,890",
    breakdown: { src: "12.4 MB", deps: "148 MB", build: "42.0 MB", git: "31.6 MB", cache: "0 MB" },
    ratios: { src: 6, deps: 63, build: 18, git: 13, cache: 0 },
    langs: [
      { name: "Go", size: "11.8 MB", pct: 95, color: "bg-cyan-500" },
      { name: "Shell", size: "0.6 MB", pct: 5, color: "bg-zinc-500" },
    ],
  },
];

const INITIAL_CACHE_ITEMS: CacheItem[] = [
  { id: "npm", name: "npm 缓存", path: "/Users/ada/.npm", sizeMB: 1150, sizeText: "1.15 GB", cmd: "npm cache clean --force", checked: true },
  { id: "go", name: "Go 模块缓存", path: "/Users/ada/go/pkg/mod", sizeMB: 820, sizeText: "820 MB", cmd: "go clean -modcache", checked: true },
  { id: "gradle", name: "Gradle 缓存", path: "/Users/ada/.gradle/caches", sizeMB: 488, sizeText: "488 MB", cmd: "rm -rf ~/.gradle/caches/*", checked: true },
  { id: "pip", name: "pip 缓存", path: "/Users/ada/Library/Caches/pip", sizeMB: 91.6, sizeText: "91.6 MB", cmd: "pip cache purge", checked: true },
  { id: "xcode", name: "Xcode 编译缓存", path: "/Users/ada/Library/Developer/Xcode/DerivedData", sizeMB: 36.2, sizeText: "36.2 MB", cmd: "rm -rf ~/Library/Developer/Xcode/DerivedData/*", checked: false },
  { id: "bun", name: "Bun 缓存", path: "/Users/ada/.bun/install/cache", sizeMB: 20.0, sizeText: "20.0 MB", cmd: "bun pm cache rm", checked: false },
];

const SIDEBAR_TAGS = [
  { name: "个人项目", count: 5, icon: "👤" },
  { name: "公司项目", count: 5, icon: "🏢" },
  { name: "开源项目", count: 2, icon: "🌐" },
  { name: "实验", count: 0, icon: "🧪" },
];

const ECOSYSTEMS = ["Flutter", "Go", "Node.js", "Python", "Rust", "Shell"];

const RANKING_ITEMS = [
  { rank: 1, name: "aurora-lab", size: "3.00 GB", pct: "59.3%", bar: 100 },
  { rank: 2, name: "aurora-web", size: "795 MB", pct: "15.4%", bar: 26 },
  { rank: 3, name: "cosmos-mobile", size: "667 MB", pct: "12.9%", bar: 22 },
  { rank: 4, name: "aurora-api", size: "234 MB", pct: "4.5%", bar: 8 },
  { rank: 5, name: "atlas-dashboard", size: "151 MB", pct: "2.9%", bar: 5 },
  { rank: 6, name: "data-pipeline", size: "121 MB", pct: "2.3%", bar: 4 },
  { rank: 7, name: "lumen-cli", size: "97.6 MB", pct: "1.9%", bar: 3 },
];

export function AppPreview() {
  const { lang, t } = useI18n();
  const { appDark, toggleAppTheme } = useTheme();
  const { showToast, copyText } = useToast();

  const [currentTab, setCurrentTab] = useState<AppTab>("list");
  const [filterType, setFilterType] = useState<FilterType>("all");
  const [filterValue, setFilterValue] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProjectId, setSelectedProjectId] = useState("aurora-web");
  const [openWithDropdown, setOpenWithDropdown] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [cacheItems, setCacheItems] = useState<CacheItem[]>(INITIAL_CACHE_ITEMS);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return APP_PROJECTS.filter((p) => {
      let passSide = true;
      if (filterType === "dir") passSide = p.dir === filterValue;
      if (filterType === "tag") passSide = p.categoryTag === filterValue;
      if (filterType === "eco") {
        passSide =
          p.tags.some((tag) => tag.toLowerCase() === filterValue.toLowerCase()) ||
          p.primaryLang.toLowerCase() === filterValue.toLowerCase();
      }

      const passQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.fullPath.toLowerCase().includes(q) ||
        p.tags.some((tag) => tag.toLowerCase().includes(q));

      return passSide && passQuery;
    });
  }, [filterType, filterValue, searchQuery]);

  const activeProject = useMemo(() => {
    const inFiltered = filteredProjects.find((p) => p.id === selectedProjectId);
    if (inFiltered) return inFiltered;
    return filteredProjects[0] ?? APP_PROJECTS[1]!;
  }, [filteredProjects, selectedProjectId]);

  const selectedCacheMB = useMemo(
    () => cacheItems.filter((c) => c.checked).reduce((sum, c) => sum + c.sizeMB, 0),
    [cacheItems],
  );
  const totalReclaimGB = ((709 + selectedCacheMB) / 1024).toFixed(2);

  function handleTabChange(tab: AppTab) {
    setCurrentTab(tab);
    setOpenWithDropdown(false);
  }

  function handleScan() {
    if (scanning) return;
    setScanning(true);
    window.setTimeout(() => {
      setScanning(false);
      showToast(
        lang === "zh"
          ? "扫描完成：14 个仓库 · 耗时 36ms · 无文件改动"
          : "Scan complete: 14 repos indexed in 36ms (Read-only)",
      );
    }, 450);
  }

  function jumpToProject(projId: string) {
    setSelectedProjectId(projId);
    handleTabChange("list");
    showToast(`已定位到仓库: ${projId}`);
  }

  function launchEditor(editorName: string, cmd: string, path: string) {
    setOpenWithDropdown(false);
    showToast(`正在使用 ${editorName} 打开 (${cmd} ${path})`);
  }

  function toggleCacheItem(idx: number) {
    setCacheItems((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, checked: !item.checked } : item)),
    );
  }

  const cardBorder = appDark ? "border-zinc-800" : "border-slate-200";
  const subText = appDark ? "text-zinc-400" : "text-slate-500";
  const boxBg = appDark ? "bg-[#141720] border-zinc-800" : "bg-slate-50/80 border-slate-200";

  function tabButtonClass(tab: AppTab) {
    const isActive = currentTab === tab;
    if (appDark) {
      return isActive
        ? "px-3 py-1 rounded-md transition-all cursor-pointer bg-indigo-600 text-white font-semibold flex items-center gap-1.5"
        : "px-3 py-1 rounded-md transition-all cursor-pointer text-zinc-400 hover:text-zinc-200 flex items-center gap-1.5";
    }
    return isActive
      ? "px-3 py-1 rounded-md transition-all cursor-pointer bg-white text-indigo-600 shadow-2xs font-semibold flex items-center gap-1.5"
      : "px-3 py-1 rounded-md transition-all cursor-pointer text-slate-600 hover:text-slate-900 flex items-center gap-1.5";
  }

  return (
    <div id="preview" className="max-w-6xl mx-auto text-left">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 px-1">
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500 dark:text-zinc-400">
          <span className="px-2 py-0.5 rounded bg-indigo-600 dark:bg-indigo-500 text-white font-semibold">
            LIVE APP PREVIEW
          </span>
          <span>{t("simHint")}</span>
        </div>
        <span className="text-xs font-mono text-slate-400 dark:text-zinc-500">
          Workspace + Archive · 14 repos · 5.99 GB
        </span>
      </div>

      {/* 桌面应用主窗口容器 */}
      <div
        className={`rounded-2xl overflow-hidden app-window-shadow transition-colors duration-200 border ${
          appDark
            ? "bg-[#0F1117] border-zinc-800 text-zinc-100"
            : "bg-white border-slate-200 text-slate-900"
        }`}
      >
        {/* 顶部应用工具栏 */}
        <div
          className={`px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-3 transition-colors ${
            appDark ? "border-zinc-800 bg-[#141720]" : "border-slate-200 bg-white"
          }`}
        >
          {/* 左侧：窗口控制点 + RepoOtter 统计 + 3个核心主视图 Tab */}
          <div className="flex items-center gap-4 flex-wrap">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#FF5F56]" />
              <span className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
              <span className="w-3 h-3 rounded-full bg-[#27C93F]" />
            </div>

            <div className="flex items-center gap-2 pr-2">
              <img
                src="/images/icon-small.png"
                alt="RepoOtter"
                className="w-6 h-6 rounded-md"
              />
              <div>
                <div className="text-xs font-bold leading-none">RepoOtter</div>
                <div className="text-[10px] font-mono text-zinc-400 mt-0.5">
                  {t("appRepoCount")}
                </div>
              </div>
            </div>

            {/* 顶部主视图切换 Tabs */}
            <div
              className={`flex items-center p-1 rounded-lg text-xs font-medium ${
                appDark ? "bg-zinc-800/80" : "bg-slate-100"
              }`}
            >
              <button type="button" onClick={() => handleTabChange("list")} className={tabButtonClass("list")}>
                {t("tabList")}
              </button>
              <button type="button" onClick={() => handleTabChange("space")} className={tabButtonClass("space")}>
                {t("tabSpace")}
              </button>
              <button type="button" onClick={() => handleTabChange("cleanup")} className={tabButtonClass("cleanup")}>
                <span>{t("tabCleanup")}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-mono border font-semibold leading-none ${
                    appDark
                      ? "bg-rose-500/20 text-rose-300 border-rose-500/30"
                      : "bg-rose-50 text-rose-600 border-rose-200"
                  }`}
                >
                  3.98G
                </span>
              </button>
            </div>
          </div>

          {/* 右侧：搜索框 + 亮/暗主题切换 + 扫描按钮 */}
          <div className="flex items-center gap-2">
            <div className="relative hidden sm:block w-48 lg:w-56">
              <svg
                className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={lang === "zh" ? "搜索项目、技术栈或路径" : "Search repos, stacks, or paths"}
                className={`w-full pl-8 pr-2.5 py-1.5 rounded-lg border text-xs outline-none transition-all ${
                  appDark
                    ? "bg-zinc-800 border-zinc-700 focus:border-indigo-500 text-zinc-100 placeholder:text-zinc-500"
                    : "bg-slate-100 border-transparent focus:border-indigo-500 focus:bg-white text-slate-900 placeholder:text-slate-400"
                }`}
              />
            </div>

            {/* 应用主题切换 */}
            <button
              type="button"
              onClick={toggleAppTheme}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                appDark
                  ? "border-zinc-700 hover:bg-zinc-800 text-amber-400"
                  : "border-slate-200 hover:bg-slate-100 text-slate-600"
              }`}
              title={lang === "zh" ? "切换应用亮色/暗色主题" : "Toggle Preview Theme"}
            >
              {appDark ? (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            </button>

            {/* 扫描按钮 */}
            <button
              type="button"
              onClick={handleScan}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium shadow-2xs transition-all cursor-pointer"
            >
              <svg
                className={`w-3.5 h-3.5 ${scanning ? "animate-spin" : ""}`}
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              <span>{t("btnScan")}</span>
            </button>
          </div>
        </div>

        {/* 主体工作区：左侧固定导航栏 + 右侧动态视图区 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px]">
          {/* 左侧边栏 (3列) */}
          <aside
            className={`lg:col-span-3 border-b lg:border-b-0 lg:border-r p-3.5 flex flex-col justify-between transition-colors ${
              appDark ? "border-zinc-800 bg-[#11141C]" : "border-slate-200 bg-slate-50/70"
            }`}
          >
            <div className="space-y-5">
              {/* 扫描目录 */}
              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-zinc-400 px-2 mb-1.5">
                  <span>{t("sideDirs")}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setFilterType("all");
                      setFilterValue("all");
                    }}
                    className="text-indigo-500 dark:text-indigo-400 hover:underline cursor-pointer"
                  >
                    {t("sideAllDirs")}
                  </button>
                </div>
                <div className="space-y-1">
                  {(
                    [
                      { name: "Workspace", path: "/Users/ada/Workspace", meta: "9 个项目 · 今天扫描" },
                      { name: "Archive", path: "/Users/ada/Archive", meta: "5 个项目 · 今天扫描" },
                    ] as const
                  ).map((dir) => {
                    const active = filterType === "dir" && filterValue === dir.name;
                    const cls = appDark
                      ? active
                        ? "bg-indigo-600/20 text-indigo-300 border border-indigo-500/30"
                        : "hover:bg-zinc-800/70 text-zinc-400"
                      : active
                        ? "bg-indigo-50 text-indigo-700"
                        : "hover:bg-slate-200/60 text-slate-600";
                    return (
                      <button
                        type="button"
                        key={dir.name}
                        onClick={() => {
                          setFilterType("dir");
                          setFilterValue(dir.name);
                        }}
                        className={`w-full text-left px-2.5 py-2 rounded-lg transition-colors cursor-pointer ${cls}`}
                      >
                        <div className="text-xs font-bold">{dir.name}</div>
                        <div className="text-[10px] font-mono opacity-75 truncate">{dir.path}</div>
                        <div className="text-[10px] opacity-75 mt-0.5">{dir.meta}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 归类标签 */}
              <div>
                <div className="text-[11px] font-semibold text-zinc-400 px-2 mb-1.5">{t("sideTags")}</div>
                <div className="space-y-0.5 text-xs">
                  {SIDEBAR_TAGS.map((tag) => {
                    const active = filterType === "tag" && filterValue === tag.name;
                    const baseCls = appDark
                      ? active
                        ? "bg-zinc-800 text-white font-semibold"
                        : "text-zinc-400 hover:bg-zinc-800/50"
                      : active
                        ? "bg-indigo-50 text-indigo-700 font-semibold"
                        : "text-slate-600 hover:bg-slate-200/50";
                    return (
                      <button
                        type="button"
                        key={tag.name}
                        onClick={() => {
                          setFilterType("tag");
                          setFilterValue(tag.name);
                        }}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg transition-colors cursor-pointer ${baseCls}`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{tag.icon}</span>
                          <span>{tag.name}</span>
                        </span>
                        <span className="font-mono text-[11px] opacity-70">{tag.count}</span>
                      </button>
                    );
                  })}
                </div>

                {/* 自动标签规则入口按钮 */}
                <button
                  type="button"
                  onClick={() =>
                    showToast(
                      lang === "zh"
                        ? "自动标签规则已启用：3 条规则命中 12 个仓库"
                        : "Auto-tag rules active: 3 rules matched 12 repos",
                    )
                  }
                  className={`mt-2 w-full flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] transition-colors cursor-pointer ${
                    appDark
                      ? "border-zinc-800 bg-zinc-900/70 hover:border-indigo-500/50 text-zinc-400 hover:text-indigo-300"
                      : "border-slate-200 bg-white hover:border-indigo-300 text-slate-600 hover:text-indigo-600"
                  }`}
                >
                  <span>🪄</span>
                  <span>{t("autoRuleBtn")}</span>
                </button>
              </div>

              {/* 技术生态 */}
              <div>
                <div className="text-[11px] font-semibold text-zinc-400 px-2 mb-2">{t("sideEco")}</div>
                <div className="flex flex-wrap gap-1.5 px-1">
                  {ECOSYSTEMS.map((eco) => {
                    const active = filterType === "eco" && filterValue === eco;
                    const cls = appDark
                      ? active
                        ? "bg-indigo-600 text-white border-indigo-500"
                        : "bg-zinc-800/90 text-zinc-300 border-zinc-700 hover:border-zinc-500"
                      : active
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300";
                    return (
                      <button
                        type="button"
                        key={eco}
                        onClick={() => {
                          setFilterType("eco");
                          setFilterValue(eco);
                        }}
                        className={`px-2 py-0.5 rounded-md border text-[11px] font-mono transition-colors cursor-pointer ${cls}`}
                      >
                        {eco}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div
              className={`mt-6 pt-3 border-t flex items-center justify-between text-[11px] font-mono px-1 ${
                appDark ? "border-zinc-800/80 text-zinc-500" : "border-slate-200/80 text-slate-400"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>go-git readonly</span>
              </span>
              <span>36ms</span>
            </div>
          </aside>

          {/* 右侧动态视图容器 (9列) */}
          <div className="lg:col-span-9">
            {currentTab === "list" && (
              <div className="grid grid-cols-1 md:grid-cols-12 h-full">
                {/* 中栏：项目卡片列表 (5列) */}
                <div
                  className={`md:col-span-5 border-b md:border-b-0 md:border-r ${cardBorder} p-3 space-y-2.5 max-h-[540px] overflow-y-auto`}
                >
                  <div className={`flex items-center justify-between px-1 text-[11px] font-semibold ${subText}`}>
                    <span>项目 ({filteredProjects.length})</span>
                    {filterType !== "all" && (
                      <button
                        type="button"
                        onClick={() => {
                          setFilterType("all");
                          setFilterValue("all");
                        }}
                        className="text-indigo-500 hover:underline cursor-pointer"
                      >
                        清除筛选
                      </button>
                    )}
                  </div>

                  {filteredProjects.length === 0 ? (
                    <div className={`p-8 text-center text-xs font-mono ${subText}`}>
                      没有匹配的仓库 / No matching repos
                    </div>
                  ) : (
                    filteredProjects.map((p) => {
                      const isSel = p.id === activeProject.id;
                      const boxStyle = appDark
                        ? isSel
                          ? "bg-indigo-950/40 border-indigo-500 ring-1 ring-indigo-500/40"
                          : "bg-[#141720] border-zinc-800 hover:border-zinc-700"
                        : isSel
                          ? "bg-indigo-50/40 border-indigo-500 ring-1 ring-indigo-500/30"
                          : "bg-white border-slate-200 hover:border-slate-300";

                      return (
                        <div
                          key={p.id}
                          onClick={() => {
                            setSelectedProjectId(p.id);
                            setOpenWithDropdown(false);
                          }}
                          className={`p-3 rounded-xl border transition-all cursor-pointer ${boxStyle}`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <div className="flex items-center gap-2 min-w-0">
                              <span
                                className={`w-4 h-4 rounded text-[10px] font-mono font-bold flex items-center justify-center ${
                                  isSel
                                    ? "bg-indigo-600 text-white"
                                    : appDark
                                      ? "bg-zinc-800 text-zinc-400"
                                      : "bg-slate-200/80 text-slate-600"
                                }`}
                              >
                                {p.rank}
                              </span>
                              <span className="font-bold text-xs truncate">{p.name}</span>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span
                                className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-medium border ${
                                  appDark ? p.primaryLangBadgeDark : p.primaryLangBadgeLight
                                }`}
                              >
                                {p.primaryLang}
                              </span>
                              <span className={`text-[10px] font-mono ${subText}`}>⎇ {p.branch}</span>
                            </div>
                          </div>
                          <div className={`text-[11px] font-mono ${subText} truncate mb-2`}>{p.shortPath}</div>
                          <div className="flex flex-wrap gap-1 mb-2.5">
                            {p.tags.slice(0, 3).map((tag) => (
                              <span
                                key={tag}
                                className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                                  appDark ? "bg-zinc-800 text-zinc-300" : "bg-slate-100 text-slate-600"
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                            {p.tags.length > 3 && (
                              <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${subText}`}>
                                +{p.tags.length - 3}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center justify-between text-xs font-mono font-bold mb-1.5">
                            <span>{p.sizeText}</span>
                            <span className={`text-[11px] font-normal ${subText}`}>{p.lastActive}</span>
                          </div>
                          <div
                            className={`w-full h-1.5 rounded-full overflow-hidden flex ${
                              appDark ? "bg-zinc-800" : "bg-slate-200/70"
                            }`}
                          >
                            <div className="bg-blue-500 h-full" style={{ width: `${p.ratios.src}%` }} />
                            <div className="bg-amber-500 h-full" style={{ width: `${p.ratios.deps}%` }} />
                            <div
                              className={`h-full ${appDark ? "bg-zinc-500" : "bg-slate-400"}`}
                              style={{ width: `${p.ratios.build}%` }}
                            />
                            <div className="bg-purple-500 h-full" style={{ width: `${p.ratios.git}%` }} />
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* 右栏：仓库深度详情检查器 (7列) */}
                <div className="md:col-span-7 p-4 sm:p-5 flex flex-col justify-between relative">
                  <div>
                    <div className={`flex items-start justify-between gap-2 pb-3.5 border-b ${cardBorder}`}>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h3 className="text-base font-extrabold truncate">{activeProject.name}</h3>
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-mono ${
                              appDark ? "bg-zinc-800 text-zinc-300" : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            ⎇ {activeProject.branch}
                          </span>
                        </div>
                        <div className={`text-xs font-mono ${subText} truncate mt-0.5`}>
                          {activeProject.fullPath}
                        </div>
                      </div>

                      {/* 打开方式按钮与弹出菜单 */}
                      <div className="relative shrink-0">
                        <button
                          type="button"
                          onClick={() => setOpenWithDropdown((v) => !v)}
                          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                            appDark
                              ? "bg-zinc-800 border-zinc-700 hover:bg-zinc-700 text-zinc-200"
                              : "bg-white border-slate-200 hover:bg-slate-50 text-slate-700 shadow-2xs"
                          }`}
                        >
                          <span className="font-mono text-indigo-500">&lt;/&gt;</span>
                          <span>打开方式</span>
                          <span className="text-[10px]">▾</span>
                        </button>

                        {openWithDropdown && (
                          <div
                            className={`absolute right-0 mt-1.5 w-52 rounded-xl border shadow-xl z-20 py-1 text-xs ${
                              appDark
                                ? "bg-[#181B26] border-zinc-700 text-zinc-200"
                                : "bg-white border-slate-200 text-slate-700"
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() =>
                                launchEditor("Visual Studio Code", "code", activeProject.fullPath)
                              }
                              className="w-full px-3 py-2 flex items-center justify-between hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer"
                            >
                              <span className="font-medium">Visual Studio Code</span>
                              <span className="font-mono text-[10px] opacity-70">code</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => launchEditor("Cursor", "cursor", activeProject.fullPath)}
                              className="w-full px-3 py-2 flex items-center justify-between hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer"
                            >
                              <span className="font-medium">Cursor</span>
                              <span className="font-mono text-[10px] opacity-70">cursor</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                launchEditor("Xcode", "open -a Xcode", activeProject.fullPath)
                              }
                              className="w-full px-3 py-2 flex items-center justify-between hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer"
                            >
                              <span className="font-medium">Xcode</span>
                              <span className="font-mono text-[10px] opacity-70">open -a Xcode</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                launchEditor("Terminal / Warp", "open -a Terminal", activeProject.fullPath)
                              }
                              className="w-full px-3 py-2 flex items-center justify-between hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer"
                            >
                              <span className="font-medium">Terminal / Warp</span>
                              <span className="font-mono text-[10px] opacity-70">CLI</span>
                            </button>
                            <div
                              className={`px-3 py-1.5 flex items-center justify-between opacity-45 border-t ${cardBorder} mt-1`}
                            >
                              <span>Zed</span>
                              <span className="font-mono text-[10px]">未安装</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* 归类标签 & 技术栈 */}
                    <div className="mt-3.5 space-y-3">
                      <div>
                        <div className={`text-[11px] font-semibold ${subText} mb-1.5`}>归类标签</div>
                        <div className="flex flex-wrap gap-1.5">
                          <span
                            className={`px-2.5 py-0.5 rounded-md text-xs font-medium border ${
                              appDark
                                ? "bg-indigo-500/15 text-indigo-300 border-indigo-500/30"
                                : "bg-indigo-50 text-indigo-700 border-indigo-200"
                            }`}
                          >
                            {activeProject.categoryTag} ✦
                          </span>
                          {activeProject.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`px-2 py-0.5 rounded-md text-xs font-mono ${
                                appDark ? "bg-zinc-800 text-zinc-300" : "bg-slate-100 text-slate-700"
                              }`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* 语言分布进度条 */}
                      <div>
                        <div className={`text-[11px] font-semibold ${subText} mb-1.5`}>
                          语言分布 (go-enry)
                        </div>
                        <div className="space-y-1.5">
                          {activeProject.langs.map((l) => (
                            <div key={l.name} className="flex items-center gap-3 text-xs">
                              <span className="w-20 font-medium truncate">{l.name}</span>
                              <div
                                className={`flex-1 h-2 rounded-full overflow-hidden ${
                                  appDark ? "bg-zinc-800" : "bg-slate-100"
                                }`}
                              >
                                <div className={`${l.color} h-full rounded-full`} style={{ width: `${l.pct}%` }} />
                              </div>
                              <span className={`w-16 text-right font-mono text-[11px] ${subText}`}>
                                {l.size}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* 占用空间四色明细拆解 */}
                      <div className="pt-1">
                        <div className={`flex items-center justify-between text-[11px] font-semibold ${subText} mb-1.5`}>
                          <span>占用空间构成</span>
                          <span className="font-mono">总计 {activeProject.sizeText}</span>
                        </div>
                        <div
                          className={`w-full h-2.5 rounded-full overflow-hidden flex mb-3 ${
                            appDark ? "bg-zinc-800" : "bg-slate-200/70"
                          }`}
                        >
                          <div className="bg-blue-500 h-full" style={{ width: `${activeProject.ratios.src}%` }} />
                          <div className="bg-amber-500 h-full" style={{ width: `${activeProject.ratios.deps}%` }} />
                          <div
                            className={`h-full ${appDark ? "bg-zinc-500" : "bg-slate-400"}`}
                            style={{ width: `${activeProject.ratios.build}%` }}
                          />
                          <div className="bg-purple-500 h-full" style={{ width: `${activeProject.ratios.git}%` }} />
                        </div>

                        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs font-mono">
                          <div className="flex justify-between">
                            <span className={subText}>源代码</span>
                            <span className="font-bold text-blue-500">{activeProject.breakdown.src}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className={subText}>文件数</span>
                            <span className="font-semibold">{activeProject.filesCount}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className={subText}>依赖</span>
                            <span className="font-bold text-amber-500">{activeProject.breakdown.deps}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className={subText}>版本库 (.git)</span>
                            <span className="font-semibold">{activeProject.breakdown.git}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className={subText}>构建产物</span>
                            <span className="font-semibold">{activeProject.breakdown.build}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className={subText}>缓存与垃圾</span>
                            <span className="font-semibold">{activeProject.breakdown.cache}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div
                    className={`mt-4 pt-3 border-t ${cardBorder} flex items-center justify-between text-[11px] font-mono ${subText}`}
                  >
                    <span>Remote: {activeProject.remote}</span>
                    <span className={`px-1.5 py-0.5 rounded ${appDark ? "bg-zinc-800" : "bg-slate-100"}`}>
                      {activeProject.manifest}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {currentTab === "space" && (
              <div className="p-4 sm:p-5 h-full flex flex-col justify-between">
                <div className={`flex items-center justify-between pb-3 mb-4 border-b ${cardBorder}`}>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm">Workspace 空间占用分布</span>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[11px] font-mono ${
                        appDark ? "bg-zinc-800 text-zinc-300" : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      d3-hierarchy Treemap
                    </span>
                  </div>
                  <span className={`text-xs font-mono ${subText}`}>共 5.06 GB · 点击区块查看详情</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 flex-1">
                  {/* 左侧 Treemap 矩形树图 (8列) */}
                  <div className="lg:col-span-8 grid grid-cols-12 gap-1.5 min-h-[340px]">
                    <div
                      onClick={() => jumpToProject("aurora-lab")}
                      className="col-span-6 treemap-tile rounded-xl bg-[#4F46E5] text-white p-3.5 flex flex-col justify-between cursor-pointer shadow-xs"
                    >
                      <div>
                        <div className="font-mono font-bold text-sm">aurora-lab</div>
                        <div className="font-mono text-xs opacity-85 mt-0.5">3.00 GB</div>
                      </div>
                      <div className="text-[11px] font-mono opacity-75">Python · PyTorch · 59.3%</div>
                    </div>

                    <div className="col-span-6 grid grid-rows-12 gap-1.5">
                      <div className="row-span-7 grid grid-cols-2 gap-1.5">
                        <div
                          onClick={() => jumpToProject("aurora-web")}
                          className="treemap-tile rounded-xl bg-[#0284C7] text-white p-3 flex flex-col justify-between cursor-pointer"
                        >
                          <div>
                            <div className="font-mono font-bold text-xs">aurora-web</div>
                            <div className="font-mono text-[11px] opacity-85">795 MB</div>
                          </div>
                          <div className="text-[10px] font-mono opacity-75">15.4%</div>
                        </div>
                        <div
                          onClick={() => jumpToProject("cosmos-mobile")}
                          className="treemap-tile rounded-xl bg-[#059669] text-white p-3 flex flex-col justify-between cursor-pointer"
                        >
                          <div>
                            <div className="font-mono font-bold text-xs">cosmos-mobile</div>
                            <div className="font-mono text-[11px] opacity-85">667 MB</div>
                          </div>
                          <div className="text-[10px] font-mono opacity-75">12.9%</div>
                        </div>
                      </div>

                      <div className="row-span-5 grid grid-cols-12 gap-1.5">
                        <div
                          onClick={() => jumpToProject("aurora-api")}
                          className="col-span-5 treemap-tile rounded-xl bg-[#F59E0B] text-white p-2.5 flex flex-col justify-between cursor-pointer"
                        >
                          <div className="font-mono font-bold text-xs truncate">aurora-api</div>
                          <div className="font-mono text-[11px] opacity-90">234 MB</div>
                        </div>
                        <div className="col-span-7 grid grid-rows-2 gap-1.5">
                          <div
                            onClick={() => showToast("atlas-dashboard: 151 MB (React + Vite)")}
                            className="treemap-tile rounded-lg bg-[#EF4444] text-white px-2.5 py-1.5 flex items-center justify-between cursor-pointer"
                          >
                            <span className="font-mono font-bold text-[11px] truncate">atlas-dashboard</span>
                            <span className="font-mono text-[10px]">151 MB</span>
                          </div>
                          <div
                            onClick={() => showToast("data-pipeline: 121 MB (Python)")}
                            className="treemap-tile rounded-lg bg-[#EC4899] text-white px-2.5 py-1.5 flex items-center justify-between cursor-pointer"
                          >
                            <span className="font-mono font-bold text-[11px] truncate">data-pipeline</span>
                            <span className="font-mono text-[10px]">121 MB</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 右侧占用排行列表 (4列) */}
                  <div className="lg:col-span-4 space-y-2.5">
                    <div className={`text-xs font-bold ${subText} mb-2`}>占用排行</div>
                    {RANKING_ITEMS.map((item) => (
                      <div key={item.name} className="text-xs">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-mono truncate">
                            <span className={`${subText} mr-1.5`}>{item.rank}</span>
                            {item.name}
                          </span>
                          <span className={`font-mono text-[11px] ${subText} shrink-0`}>
                            {item.size} · {item.pct}
                          </span>
                        </div>
                        <div
                          className={`w-full h-1.5 rounded-full overflow-hidden ${
                            appDark ? "bg-zinc-800" : "bg-slate-100"
                          }`}
                        >
                          <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${item.bar}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {currentTab === "cleanup" && (
              <div className="p-4 sm:p-5 space-y-4 max-h-[540px] overflow-y-auto">
                <div className={`p-4 rounded-xl border ${boxBg} flex flex-wrap items-center justify-between gap-4`}>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-mono font-extrabold text-indigo-500">
                        {totalReclaimGB} GB
                      </span>
                      <span className="text-xs font-semibold">可以安全清出来</span>
                    </div>
                    <div className={`text-[11px] font-mono ${subText} mt-1`}>
                      重复项目 709 MB · 已选系统缓存 {(selectedCacheMB / 1024).toFixed(2)} GB · 超大单文件 3.00 GB
                    </div>
                  </div>
                  <div
                    className={`text-[11px] font-mono px-2.5 py-1 rounded-lg border ${
                      appDark
                        ? "bg-emerald-500/10 text-emerald-300 border-emerald-500/25"
                        : "bg-emerald-50 text-emerald-700 border-emerald-200"
                    }`}
                  >
                    🔒 全程只读扫描 · 绝不自动删除
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold mb-1.5">
                    重复项目{" "}
                    <span className={`font-normal ${subText}`}>
                      (同一个仓库在多个地方存着，留下一份就好)
                    </span>
                  </div>
                  <div className={`p-3 rounded-xl border ${cardBorder} flex items-center justify-between text-xs`}>
                    <div>
                      <div className="font-mono font-bold">aurora-web</div>
                      <div className={`text-[11px] font-mono ${subText} mt-0.5`}>
                        _/Workspace/aurora-web (活跃) &nbsp;·&nbsp; _/Archive/aurora-web (冗余副本)
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono font-bold text-amber-500">2 份 · 709 MB</span>
                      <button
                        type="button"
                        onClick={() => showToast("已在 Finder 中对比两份 aurora-web 目录")}
                        className={`px-2 py-1 rounded border ${cardBorder} hover:border-indigo-500 text-[11px] cursor-pointer`}
                      >
                        定位
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold mb-1.5">
                    系统开发缓存{" "}
                    <span className={`font-normal ${subText}`}>(随时可以删除，需要时会重新下载)</span>
                  </div>
                  <div
                    className={`divide-y border rounded-xl overflow-hidden ${
                      appDark
                        ? "divide-zinc-800 border-zinc-800"
                        : "divide-slate-100 border-slate-200"
                    }`}
                  >
                    {cacheItems.map((c, idx) => (
                      <div
                        key={c.id}
                        className={`px-3 py-2 flex items-center justify-between gap-2 text-xs ${
                          appDark ? "bg-[#141720]" : "bg-white"
                        }`}
                      >
                        <label className="flex items-center gap-2.5 min-w-0 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={c.checked}
                            onChange={() => toggleCacheItem(idx)}
                            className="rounded accent-indigo-600 cursor-pointer"
                          />
                          <span className="font-medium shrink-0">{c.name}</span>
                          <span className={`font-mono text-[11px] ${subText} truncate hidden sm:inline`}>
                            {c.path}
                          </span>
                        </label>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="font-mono font-semibold">{c.sizeText}</span>
                          <button
                            type="button"
                            onClick={() => copyText(c.cmd)}
                            className={`px-2 py-0.5 rounded font-mono text-[10px] transition-colors cursor-pointer ${
                              appDark
                                ? "bg-zinc-800 text-zinc-300 hover:bg-indigo-600 hover:text-white"
                                : "bg-slate-100 text-slate-600 hover:bg-indigo-600 hover:text-white"
                            }`}
                            title={c.cmd}
                          >
                            复制命令
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-bold mb-1.5">
                    最大的文件{" "}
                    <span className={`font-normal ${subText}`}>(多半是模型权重、录屏或打包产物)</span>
                  </div>
                  <div className={`p-3 rounded-xl border ${cardBorder} flex items-center justify-between gap-2 text-xs`}>
                    <div className="min-w-0">
                      <div className="font-mono font-bold text-rose-500">qwen3-8b.gguf</div>
                      <div className={`font-mono text-[11px] ${subText} truncate`}>
                        /Users/ada/Workspace/aurora-lab/qwen3-8b.gguf
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono font-bold">3.00 GB</span>
                      <button
                        type="button"
                        onClick={() => showToast("已在 Finder 中高亮选中 qwen3-8b.gguf")}
                        className={`px-2 py-1 rounded border ${cardBorder} hover:border-indigo-500 text-[11px] cursor-pointer`}
                      >
                        Finder 定位
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
