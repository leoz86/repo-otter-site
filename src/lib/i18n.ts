export type Lang = "zh" | "en";

export const TITLES: Record<Lang, string> = {
  zh: "獭库 RepoOtter · 散落本机的代码仓库，一处找齐、安全瘦身",
  en: "RepoOtter · Scattered local Git repositories, indexed & safely slimmed down",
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
  zh: "獭库 RepoOtter 是一款 100% 离线开源的本地代码仓库管理与空间清理工具，支持毫秒级扫描、绿灯废纸篓安全清理 node_modules / target / .venv、系统缓存官方清理命令、依赖反查、Git Worktree 识别与 Cmd+K 命令面板。",
  en: "RepoOtter is an open-source (GPL-3.0), 100% offline local Git repository manager & disk optimizer for macOS, Windows, and Linux. Safe reversible Trash cleanup, system cache prune commands, dependency reverse lookup, Git Worktree detection, and Cmd+K launcher.",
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
  heroPill: "纯原生轻量体积 · 零遥测离线核心 · 支持 IDE & 终端直达 · Cmd+K 命令面板",
  heroTitleLine1: "散落本机的上百个代码仓库，",
  heroTitleLine2: "一处找齐、安全瘦身。",
  heroSubtitlePrefix:
    "毫秒级离线扫描，看穿依赖与构建虚胖，通过安全白名单可逆移入废纸篓；支持依赖包反查、Worktree 精准识别、只读工程体检、Cmd+K 秒速跳转与 ",
  heroSubtitleSuffix: " 等超大模型权重雷达。",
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
    "Lightweight Native Binary · Zero Telemetry · IDE & Terminal Auto-Detect · Cmd+K Palette",
  heroTitleLine1: "Scattered local Git repositories,",
  heroTitleLine2: "indexed & safely slimmed down.",
  heroSubtitlePrefix:
    "Scan offline in milliseconds, move regeneratable dependencies safely to Trash, reverse-lookup packages, detect Git Worktrees, run read-only health checks, jump via Cmd+K, and spot forgotten ",
  heroSubtitleSuffix: " model weights.",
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
