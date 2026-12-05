export type Lang = "zh" | "en";

export const TITLES: Record<Lang, string> = {
  zh: "RepoOtter (獭库) - 开发者磁盘空间分析与清理工具 | 清理 node_modules、开发缓存与重复 Git 仓库",
  en: "RepoOtter - Developer Disk Space Analyzer & Cleaner for Git Repos, node_modules & Dev Caches",
};

export const CLEAN_CACHE_TITLES: Record<Lang, string> = {
  zh: "安全清理 node_modules、Xcode DerivedData 与开发缓存指南 · RepoOtter (獭库)",
  en: "Clean node_modules, Xcode DerivedData & Dev Caches Safely · RepoOtter",
};

export const DISK_ANALYZER_TITLES: Record<Lang, string> = {
  zh: "开发者 Treemap 磁盘空间分析与重复 Git 仓库排查 · RepoOtter (獭库)",
  en: "Developer Disk Space Analyzer (Treemap) & Duplicate Git Repo Finder · RepoOtter",
};

export const VS_TITLES: Record<Lang, string> = {
  zh: "RepoOtter vs npkill、WizTree 与 DaisyDisk：开发者磁盘清理工具对比",
  en: "RepoOtter vs npkill, WizTree & DaisyDisk: Developer Disk Cleaner Comparison",
};

export const RELEASE_TITLES: Record<Lang, string> = {
  zh: "版本记录 · 獭库 RepoOtter",
  en: "Releases · RepoOtter",
};

export const PRIVACY_TITLES: Record<Lang, string> = {
  zh: "隐私与联网说明 · 獭库 RepoOtter",
  en: "Privacy & Network Usage · RepoOtter",
};

export const DESCRIPTIONS: Record<Lang, string> = {
  zh: "RepoOtter (獭库) 是一款 100% 离线开源的开发者磁盘空间分析与清理工具。毫秒级扫描本地 Git 仓库，交互式 Treemap 透视源码与依赖占用，安全移入废纸篓清理 node_modules、target、.venv 与 Xcode DerivedData，一键获取 npm / Go / Gradle 缓存清理命令并找出重复 Git 仓库与 AI 模型大文件。",
  en: "RepoOtter is an open-source (GPL-3.0), 100% offline developer disk space analyzer & cleaner for macOS, Windows, and Linux. Clean node_modules, target, .venv, and Xcode DerivedData safely to Trash, audit npm/Go/Gradle caches, visualize space with Treemaps, and find duplicate Git repos & AI model weights.",
};

export const CLEAN_CACHE_DESCRIPTIONS: Record<Lang, string> = {
  zh: "面向开发者的安全清理指南：使用清单佐证与 Git 跟踪文件拦截，可逆移入废纸篓清理旧项目 node_modules、Rust target、Python .venv、Pods，并一键复制 npm、pnpm、Go、Gradle、Homebrew 与 Xcode DerivedData 官方清理命令。",
  en: "Safely reclaim tens of gigabytes from idle node_modules, Rust target/, Python .venv, Pods, and global npm, pnpm, Go, Gradle, Homebrew, and Xcode DerivedData caches with manifest & git-tracked safety checks.",
};

export const DISK_ANALYZER_DESCRIPTIONS: Record<Lang, string> = {
  zh: "专为开发者设计的交互式 Treemap 磁盘空间分析工具：按源码、依赖、构建产物、.git、IDE 缓存与 AI 模型权重 (.gguf / .safetensors) 六维拆解空间，找出重复克隆的 Git 仓库并智能排除 Git Worktree。",
  en: "Interactive Treemap disk space analyzer built for developers: separate source code, dependencies, build outputs, .git history, IDE caches, and local AI model weights (.gguf/.safetensors), plus duplicate Git repo detection with Worktree support.",
};

export const VS_DESCRIPTIONS: Record<Lang, string> = {
  zh: "客观对比 RepoOtter 与 npkill、WizTree、DaisyDisk 在跨平台、多语言依赖清理、安全废纸篓+Git 护栏、系统开发缓存、Treemap 工程分析与重复仓库识别上的核心差异，帮开发者选对工具。",
  en: "Compare RepoOtter vs npkill, WizTree, and DaisyDisk across macOS/Windows/Linux support, multi-language dev cleanup, Git-tracked safety guards, global dev caches, Treemap analysis, and duplicate Git repo detection.",
};

export const RELEASE_DESCRIPTIONS: Record<Lang, string> = {
  zh: "查看獭库 RepoOtter 各版本完整更新日志、功能演进与历史发布记录，支持 macOS、Windows 与 Linux 多架构下载。",
  en: "Browse full RepoOtter release notes, version history, and changelog across macOS, Windows, and Linux builds.",
};

export const PRIVACY_DESCRIPTIONS: Record<Lang, string> = {
  zh: "獭库 RepoOtter 隐私与联网使用说明：桌面端 100% 本地扫描、严格只读 Git 解析、零账号零遥测，清晰披露每一项可选联网行为。",
  en: "RepoOtter Privacy & Network Usage Policy: 100% local scanning, strictly read-only Git inspection, zero accounts, zero desktop telemetry, and transparent network disclosures.",
};

export const zh = {
  brandSub: "獭库",
  navPreview: "交互演示",
  navXray: "核心能力",
  navCleanup: "安全清理",
  navPrivacy: "隐私说明",
  navDownload: "下载",
  navCta: "下载安装包",
  themeToLight: "亮色",
  themeToDark: "暗色",
  themeToggleTitle: "切换整站暗色/亮色模式",
  heroPill: "开源离线开发者磁盘分析与清理工具 · macOS / Windows / Linux · 零遥测",
  heroTitleLine1: "开发者磁盘空间分析与清理，",
  heroTitleLine2: "看清所有仓库、安全释放几十 GB。",
  heroSubtitlePrefix:
    "毫秒级离线扫描本机代码目录，用交互式 Treemap 透视源码、node_modules、target、.venv、Xcode DerivedData 与 Gradle / npm / Go 缓存占用，一键安全移入废纸篓、找出重复 Git 仓库与 ",
  heroSubtitleSuffix: " 等大体积 AI 模型权重。",
  heroDemoBtn: "交互体验桌面端界面",
  copyBtn: "复制",
  gatekeeperToggle: "macOS 首次打开提示「无法验证开发者」？点此查看一行命令解决",
  gatekeeperDesc:
    "若遇 macOS 隔离限制，在终端执行以下命令移除隔离属性即可正常启动：",
  spotHeadingLine1: "普通磁盘工具只看得见文件夹大小，",
  spotHeadingLine2: "RepoOtter 看得懂你的代码工程。",
  spotSub:
    "专为拥有几十上百个本地仓库的开发者打造：不仅能透视空间与安全清理，更是高频顺手的本机代码资产台账与启动器。",
  card1Title: "绿灯安全清理：可重建依赖与构建产物，可逆移入废纸篓",
  card1Desc:
    "安全白名单与展示表彻底隔离（绝不触碰 packages/build/bin 等多义目录），叠加清单佐证与 Git 跟踪文件只读拦截，批量移入系统废纸篓随时可恢复。",
  card2Title: "黄灯系统缓存 & 精准排重：官方清理命令 + Worktree 识别",
  card2DescPrefix:
    "汇总 npm / pnpm / Go / Gradle / Homebrew / Xcode 等整机缓存，一键复制官方 CLI 清理命令；精准识别 Git Worktree，绝不误报为重复克隆。",
  card3Title: "Cmd/Ctrl+K 全局命令面板 + IDE / 终端 / 自定义打开器",
  card3DescPrefix:
    "自动探测 VS Code、Cursor、Windsurf、Trae、Zed、JetBrains 及 Ghostty / iTerm2 / Warp 等终端；支持自定义命令、设默认项与双击卡片直达。",
  card4Title: "依赖包反查、只读工程体检与换机一键迁移脚本",
  card4Desc:
    "点击依赖包名即刻用 dep: 反查本机所有关联项目；只读检查项目级 Git 邮箱与本地 .env 敏感文件；一键导出 JSON 配置备份与换机批量 git clone 脚本。",
  privTitle: "隐私优先与透明联网承诺",
  privDesc:
    "你的源码、路径、README 与环境变量 100% 留在本地。零账号、零遥测、绝不静默删除任何文件。",
  p1Title: "Git 全程严格只读",
  p1Desc:
    "基于 go-git 纯只读模式解析分支、提交历史与 .git/index，绝不改写仓库文件或引发锁冲突。",
  p2Title: "分级可逆安全清理",
  p2Desc:
    "可清理白名单须过清单佐证与 Git 跟踪拦截，全部移入系统废纸篓并经二次确认，绝不静默删源码。",
  p3Title: "仅在必要时透明联网",
  p3Desc:
    "核心扫描与分析完全离线；仅在自动更新与（若启用的）安全漏洞查询时发起公开只读请求，绝不上传私有数据。",
  p4Title: "GPL-3.0 开源可审计",
  p4Desc:
    "完整源码公开可审计，所有路径扫描、白名单校验与网络请求逻辑均接受开发者社区检验。",
  privFullLink: "阅读完整《隐私与联网使用说明》",
  ossCreditsTitle: "STANDING ON OPEN SOURCE · 底层核心库与用户价值",
  ossGit: "纯 Go 只读解析 Git 仓库状态、历史与索引",
  ossEnry: "GitHub 同款离线技术栈与语言判定",
  ossD3: "驱动交互式目录 Treemap 空间可视化",
  ossMygo: "轻量原生桌面窗口、系统废纸篓与桥接层",
  ossIcons: "清晰直观的文件类型与工具生态图标",
  dlHeading: "选择你的操作系统，立即开始使用",
  dlSub: "下载即用，无需注册登录 · 版本与 MD5 校验值直接读取自发布清单",
  dlBtn: "下载",
  dlMd5Label: "MD5 校验",
  dlMd5Copy: "复制 MD5",
  dlMd5Loading: "正在读取发布校验值…",
  dlChecksumsAll: "查看完整 MD5SUMS / SHA256SUMS",
  faqHeading: "常见问题解答 (FAQ)",
  footReleases: "版本记录",
  footPrivacy: "隐私说明",
  footIssues: "问题反馈",
  releasesEyebrow: "RELEASES",
  releasesTitle: "版本记录",
  releasesPageText:
    "所有公开发布的版本及变更说明，与桌面端内建更新检查读取同一份远程清单。",
  releasesLatest: "最新",
  releasesSource: "查看原始 versions.json",
  releasesBackHome: "返回首页",
} as const;

export type MessageKey = keyof typeof zh;

export const en: Record<MessageKey, string> = {
  brandSub: "Native Repo Manager",
  navPreview: "Live Demo",
  navXray: "Features",
  navCleanup: "Cleanup",
  navPrivacy: "Privacy",
  navDownload: "Download",
  navCta: "Download",
  themeToLight: "Light",
  themeToDark: "Dark",
  themeToggleTitle: "Toggle Dark / Light Theme",
  heroPill:
    "Open-Source Offline Developer Disk Analyzer & Cleaner · macOS / Windows / Linux",
  heroTitleLine1: "Developer disk space analyzer & cleaner",
  heroTitleLine2: "for Git repos, node_modules & dev caches.",
  heroSubtitlePrefix:
    "Scan local projects offline in milliseconds, inspect source vs. node_modules, target, .venv, Xcode DerivedData, and Gradle / npm / Go caches via interactive Treemaps, safely reclaim space to Trash, find duplicate Git repos & ",
  heroSubtitleSuffix: " AI model weights.",
  heroDemoBtn: "Try Interactive App UI",
  copyBtn: "Copy",
  gatekeeperToggle:
    'macOS says "Apple cannot check it for malicious software"? View 1-line fix',
  gatekeeperDesc:
    "If macOS Gatekeeper flags a build, run this command once in Terminal to clear quarantine:",
  spotHeadingLine1: "Generic disk cleaners only see folder sizes.",
  spotHeadingLine2: "RepoOtter understands code engineering.",
  spotSub:
    "Built for developers juggling dozens or hundreds of repositories—combining space X-Ray, safe Trash cleanup, and an instant local project launcher.",
  card1Title: "Green-Light Trash Cleanup: Regeneratable Dependencies & Builds",
  card1Desc:
    "Uses a dedicated whitelist (excluding ambiguous folders like packages/build/bin), manifest corroboration, and read-only git-tracked checks before moving items to Trash.",
  card2Title: "Machine Caches & Smart Dedupe: Official CLI Commands + Worktrees",
  card2DescPrefix:
    "Audits npm, pnpm, Go, Gradle, Homebrew, and Xcode caches with 1-click official CLI clean commands; recognizes Git Worktrees so they are never flagged as duplicate clones.",
  card3Title: "Cmd/Ctrl+K Palette + IDE, Terminal & Custom Openers",
  card3DescPrefix:
    "Auto-detects VS Code, Cursor, Windsurf, Trae, Zed, JetBrains, and Ghostty / iTerm2 / Warp; pin default openers, add custom CLI templates, or double-click any card.",
  card4Title: "Dependency Reverse Lookup, Health Check & Migration Export",
  card4Desc:
    "Click any package to filter all local projects with dep:; inspect local git user.email and .env files read-only; export JSON backups and machine-migration clone scripts.",
  privTitle: "Privacy First & Transparent Network Usage",
  privDesc:
    "Your code, paths, READMEs, and .env files stay 100% local. Zero accounts, zero telemetry, and never deletes files silently.",
  p1Title: "Strictly Read-Only Git",
  p1Desc:
    "Inspects branches, history, and .git/index via go-git in strict read-only mode—never mutates repos or causes lock conflicts.",
  p2Title: "Reversible Safety-Gated Cleanup",
  p2Desc:
    "Cleanable folders pass manifest and git-tracked checks, require explicit confirmation, and move only to the OS Trash.",
  p3Title: "Minimal, Transparent Network",
  p3Desc:
    "Core features work 100% offline. Outbound requests happen only for self-updates and (when enabled) public vulnerability lookups—never uploading private code or paths.",
  p4Title: "GPL-3.0 Auditable Open Source",
  p4Desc:
    "Full source code is open under GPL-3.0 so every scanner, whitelist, and network call can be independently verified.",
  privFullLink: "Read full Privacy & Network Usage Policy",
  ossCreditsTitle: "STANDING ON OPEN SOURCE · CORE LIBRARIES & USER VALUE",
  ossGit: "Pure Go read-only Git repo, history & index parser",
  ossEnry: "GitHub’s fast offline language detector",
  ossD3: "Interactive directory Treemap visualization",
  ossMygo: "Lightweight native desktop window & OS Trash bridge",
  ossIcons: "Crisp file type & ecosystem iconography",
  dlHeading: "Choose your OS and start in seconds",
  dlSub: "Ready offline with no sign-up · Version & MD5 checksums loaded live from release manifests",
  dlBtn: "Download",
  dlMd5Label: "MD5",
  dlMd5Copy: "Copy MD5",
  dlMd5Loading: "Loading release checksum…",
  dlChecksumsAll: "View full MD5SUMS / SHA256SUMS",
  faqHeading: "Frequently Asked Questions",
  footReleases: "Changelog",
  footPrivacy: "Privacy",
  footIssues: "Issues",
  releasesEyebrow: "RELEASES",
  releasesTitle: "Release History",
  releasesPageText:
    "All published versions and release notes, fetched live from the same manifest used by the desktop updater.",
  releasesLatest: "Latest",
  releasesSource: "View raw versions.json",
  releasesBackHome: "Back to Home",
};

const MESSAGES: Record<Lang, Record<MessageKey, string>> = { zh, en };

export function translate(lang: Lang, key: MessageKey): string {
  return MESSAGES[lang][key];
}
