/** The text of the site. The Chinese one is the source; the others follow
 *  it key by key, so a missing translation is a compile error. */
export const zh = {
  // 品牌
  brand: "獭库",

  // 导航
  navFeatures: "功能",
  navInterface: "仓库列表",
  navSpace: "空间分析",
  navReclaim: "可回收空间",
  navCleanup: "系统清理",
  navRules: "标签规则",
  navEditors: "打开方式",
  navPrivacy: "离线",
  navFaq: "常见问题",
  navDownload: "下载",
  navReleases: "版本记录",
  navLanguage: "语言",
  navMenu: "菜单",

  // 首屏
  heroBadge: "macOS · Windows · Linux",
  heroTitle1: "本地代码仓库，",
  heroTitle2: "一处看清。",
  heroText: "扫描本机目录，查看 Git 仓库、技术栈、提交记录和磁盘占用。扫描和分析都在本机完成。",
  heroCta1: "下载安装包",
  heroCta2: "预览应用界面",
  heroMeta: "0.1.2 beta · GPL-3.0 开源",

  // 功能
  featuresTitle: "从找到仓库到打开项目",
  feature1t: "扫描 Git 仓库",
  feature1d: "选好目录，一次查看里面的仓库、当前分支、远程地址和最近修改时间。",
  feature3t: "查看项目技术栈",
  feature3d: "根据 package.json、go.mod 等清单和源码文件识别语言与框架。",
  feature4t: "浏览项目文件",
  feature4d: "直接查看 README 和目录树，展开文件夹就能看到里面的文件及其大小。",
  feature5t: "查看 Git 提交记录",
  feature5d: "按分支查看本地提交记录，了解分支领先或落后多少个提交。",

  // 界面
  uiEyebrow: "应用界面预览",
  uiImgAlt: "獭库的三栏界面：左侧导航、中间项目卡片、右侧项目详情",

  // 空间分析
  spaceEyebrow: "空间分析",
  spaceTitle1: "磁盘空间，",
  spaceTitle2: "都用在哪儿了？",
  spaceText: "用矩形图（treemap）查看全部已扫描项目，也可以只看当前目录。点进大块，继续查看子目录。",
  spacePoint1t: "分开看源码和依赖",
  spacePoint1d: "源码、依赖、构建产物和缓存分别统计。",
  spacePoint3t: "切换统计视角",
  spacePoint3d: "按目录、分类或语言查看占用。",
  spaceImgAlt: "RepoOtter 的空间分析：treemap 与占用排行并排",

  // 可回收空间
  reclaimEyebrow: "可回收空间",
  reclaimTitle1: "磁盘快满了，",
  reclaimTitle2: "先看看哪些能腾出来。",
  reclaimText: "找出重复仓库、半年没有提交的项目和占用最大的文件。",
  reclaimPoint1t: "认出不同目录里的同一个仓库",
  reclaimPoint1d: "按 Git 远程地址归并，SSH 和 HTTPS 两种地址都能识别。",
  reclaimPoint2t: "留意仅本地的项目",
  reclaimPoint2d: "没有配置远程仓库的项目会标为「仅本机」。",
  reclaimImgAlt: "RepoOtter 的可回收空间：重复项目、久未动过的项目和最大的文件",

  // 系统清理
  cleanupEyebrow: "系统清理",
  cleanupTitle1: "开发缓存，",
  cleanupTitle2: "也能一起查。",
  cleanupText: "查看 npm、Go Modules、Gradle、Xcode 等工具的缓存大小和位置，也可以在不同扫描目录之间查找重复仓库。",
  cleanupPoint3t: "清理由你决定",
  cleanupPoint3d: "獭库只扫描并列出结果。",
  cleanupImgAlt: "獭库的系统清理：跨目录的重复项目与系统缓存",

  // 标签规则
  rulesEyebrow: "自动标签规则",
  rulesTitle1: "工作、个人、开源，",
  rulesTitle2: "按你的方式分。",
  rulesText: "给项目加上自己的标签，或按仓库所有者设置自动标签规则。",
  rulesPoint1t: "给公司仓库加标签",
  rulesPoint1d: "比如匹配 GitHub 组织 acme，将它旗下的仓库归到「工作」。",
  rulesPoint3t: "随时调整规则",
  rulesPoint3d: "修改规则后无需重新扫描。",
  rulesImgAlt: "RepoOtter 的自动标签规则：选标签、选匹配位置、写关键词",

  // 打开方式
  editorsEyebrow: "打开方式",
  editorsTitle1: "找到项目，",
  editorsTitle2: "直接打开。",
  editorsText: "从獭库把项目交给已安装的 VS Code、Cursor、Zed 或 JetBrains IDE 等编辑器。",
  editorsImgAlt: "RepoOtter 的打开方式下拉菜单",

  // 离线与隐私
  privacyEyebrow: "离线与隐私",
  privacyTitle1: "代码和扫描结果，",
  privacyTitle2: "留在本机。",
  privacyText: "獭库在本机读取仓库目录、项目清单和 Git 历史。",
  privacyBadge: "断网也能扫描项目",
  privacyItem1t: "技术栈识别不联网",
  privacyItem1d: "项目语言和框架由本机文件识别，无需连接 GitHub 或其他服务。",
  privacyItem2t: "图标全部内置",
  privacyItem2d: "文件和编辑器图标随应用安装。",
  privacyItem3t: "以只读方式查看仓库",
  privacyItem3d: "查看提交和分支时，仓库文件和当前分支保持原样。",
  privacyItem4t: "没有遥测",
  privacyItem4d: "应用不收集使用数据或崩溃报告。",

  // 下载
  downloadTitle: "下载獭库",
  downloadText: "选择系统和处理器架构下载安装包。安装后可离线使用。",
  downloadMacHint: "下载 .dmg，拖进「应用程序」就能用。",
  downloadWindowsHint: "下载 .exe 安装包，双击安装。",
  downloadLinuxHint: "下载 .tar.gz，解压后可找到可执行文件和安装脚本。",
  downloadMeta: "GPL-3.0 开源 · 0.1.2 beta",

  // 版本记录
  releasesEyebrow: "版本记录",
  releasesTitle: "更新记录",
  releasesLatest: "最新",
  releasesSource: "查看版本记录源文件",
  releasesPageText: "每一个发布的版本都记在这里，改了什么、什么时候发的，一页看完。",
  releasesViewAll: "查看全部更新记录",
  releasesTeaserText: "最新版本改了什么，完整的更新记录在单独的页面里。",
  releasesBackHome: "回到首页",

  // 常见问题
  faqTitle: "常见问题",
  faq1q: "它会修改我的项目吗？",
  faq1a:
    "不会。全程只读：不改文件、不提交、不拉取、不切分支。git 历史只是读出来给你看，删掉整个目录它也只会从自己的清单里移除。",
  faq2q: "一定要联网吗？",
  faq2a:
    "不需要。技术栈识别、图标、README 渲染全部在本机完成，首次启动后断网也能用整个应用。",
  faq3q: "支持哪些系统？",
  faq3a:
    "macOS（Apple Silicon 与 Intel）、Windows（x64 与 arm64）、Linux（x64 与 arm64）都有现成的安装包，在上面的下载区按平台挑。",
  faq4q: "团队怎么用？有授权吗？",
  faq4a: "个人和团队都可以按 GPL-3.0 协议使用。",
  faq5q: "怎么识别项目的技术栈？",
  faq5a: "獭库读取 package.json、go.mod、pom.xml 等清单，再结合源码判断项目用到的语言和框架。",
  faq6q: "它会删我的文件吗？",
  faq6a:
    "不会。可回收空间和系统清理只做统计：把重复的项目、久未动的项目和缓存目录算清楚，删不删、怎么删都由你决定。",
  faq7q: "标签是写死的吗？",
  faq7a:
    "不是。标签由你自己定，名字、图标、颜色都能挑；还能写规则，按仓库归属的用户名（github、gitee、gitlab 都一样）自动给项目贴标签。",
  faq8q: "会拖慢电脑吗？",
  faq8a: "扫描在后台运行，可以查看进度，也可以随时取消。",

  // 页脚
  footerDesc: "在本机查看 Git 仓库、技术栈、提交记录和磁盘占用。",
  footerLicense: "以 GPL-3.0 协议发布 · © 2026 獭库",
  footerOssTitle: "用到的开源项目",
  footerOssNote: "每个库的许可与用途，都写在应用的「关于」页里。",
  ossMygo: "桌面框架",
  ossGoGit: "读本地 git 历史",
  ossGoEnry: "离线识别语言",
  ossReactVite: "界面",
  ossD3: "空间 treemap",
  ossMaterial: "文件与文件夹图标",
  ossSimpleIcons: "编辑器图标",
  ossMarked: "渲染 README",
} as const;

/** MessageKey is every piece of text of the site. */
export type MessageKey = keyof typeof zh;

/** en is the English text. It has the same keys as the Chinese one. */
export const en: Record<MessageKey, string> = {
  brand: "RepoOtter",

  navFeatures: "Features",
  navInterface: "Repositories",
  navSpace: "Disk usage",
  navReclaim: "Free up space",
  navCleanup: "System cleanup",
  navRules: "Label rules",
  navEditors: "Open with",
  navPrivacy: "Offline",
  navFaq: "FAQ",
  navDownload: "Download",
  navReleases: "Releases",
  navLanguage: "Language",
  navMenu: "Menu",

  heroBadge: "macOS · Windows · Linux",
  heroTitle1: "Your local repositories,",
  heroTitle2: "all in one place.",
  heroText: "Scan local folders to see your Git repositories, tech stacks, commit history, and disk usage. Scanning and analysis run on your computer.",
  heroCta1: "Download",
  heroCta2: "Preview the app",
  heroMeta: "0.1.2 beta · Open source under GPL-3.0",

  featuresTitle: "From finding a repo to opening it",
  feature1t: "Find Git repositories",
  feature1d: "Choose a folder to see the repositories inside, along with their current branch, remote URL, and last modified date.",
  feature3t: "See what a project uses",
  feature3d: "See languages and frameworks identified from source files and manifests such as package.json and go.mod.",
  feature4t: "Browse project files",
  feature4d: "Open the README and expand the file tree to see what is inside each folder and how large the files are.",
  feature5t: "Browse Git history",
  feature5d: "Browse local commits by branch and see how many commits a branch is ahead or behind.",

  uiEyebrow: "App preview",
  uiImgAlt: "RepoOtter's three-column interface: navigation left, project cards in the middle, details on the right",

  spaceEyebrow: "Disk usage",
  spaceTitle1: "See where your",
  spaceTitle2: "disk space goes.",
  spaceText: "Use the treemap to explore all scanned projects or focus on one folder. Select a large block to look inside it.",
  spacePoint1t: "Break down the totals",
  spacePoint1d: "See separate totals for source code, dependencies, build output, and caches.",
  spacePoint3t: "Change the breakdown",
  spacePoint3d: "Group disk usage by folder, category, or language.",
  spaceImgAlt: "RepoOtter's space analysis: a treemap next to the ranking",

  reclaimEyebrow: "Reclaimable space",
  reclaimTitle1: "Running out of space?",
  reclaimTitle2: "See what you could reclaim.",
  reclaimText: "Find duplicate repositories, projects without a commit in six months, and your largest files.",
  reclaimPoint1t: "Find copies of the same repository",
  reclaimPoint1d: "Copies are grouped by Git remote, with both SSH and HTTPS URLs supported.",
  reclaimPoint2t: "Spot local-only projects",
  reclaimPoint2d: "Projects without a configured Git remote are marked “Local only.”",
  reclaimImgAlt: "RepoOtter's reclaimable space: duplicate projects, untouched projects and the biggest files",

  cleanupEyebrow: "System cleanup",
  cleanupTitle1: "Check your",
  cleanupTitle2: "development caches.",
  cleanupText: "Check the size and location of caches for tools such as npm, Go Modules, Gradle, and Xcode. You can also find duplicate repositories across scanned folders.",
  cleanupPoint3t: "Review before removing anything",
  cleanupPoint3d: "RepoOtter scans and reports what it finds.",
  cleanupImgAlt: "RepoOtter's system cleanup: repositories duplicated across directories and system caches",

  rulesEyebrow: "Automatic label rules",
  rulesTitle1: "Work, personal, open source.",
  rulesTitle2: "Organize repos with labels.",
  rulesText: "Label repositories by hand or set up rules that match repository owners.",
  rulesPoint1t: "Label company repositories",
  rulesPoint1d: "For example, match the GitHub organization acme and give its repositories a Work label.",
  rulesPoint3t: "Edit rules anytime",
  rulesPoint3d: "Rule changes apply without rescanning.",
  rulesImgAlt: "RepoOtter's automatic label rules: choose a label, where to match, and the keywords",

  editorsEyebrow: "Open with",
  editorsTitle1: "Found your project?",
  editorsTitle2: "Open it in your editor.",
  editorsText: "Open the project in an installed editor such as VS Code, Cursor, Zed, or a JetBrains IDE.",
  editorsImgAlt: "RepoOtter's “Open with” menu",

  privacyEyebrow: "Offline & privacy",
  privacyTitle1: "Your code and scan results",
  privacyTitle2: "stay on your computer.",
  privacyText: "RepoOtter reads repository folders, project manifests, and Git history locally.",
  privacyBadge: "Scan repositories offline",
  privacyItem1t: "Stack detection never goes online",
  privacyItem1d: "Languages and frameworks are identified from local files without contacting GitHub or other services.",
  privacyItem2t: "Every icon is bundled",
  privacyItem2d: "File icons and editor logos are bundled with the app.",
  privacyItem3t: "Read-only repository access",
  privacyItem3d: "Browsing commits and branches leaves your files and checked-out branch untouched.",
  privacyItem4t: "No telemetry",
  privacyItem4d: "The app collects no usage data or crash reports.",

  downloadTitle: "Download RepoOtter",
  downloadText: "Choose an installer for your operating system and processor. The app works offline after installation.",
  downloadMacHint: "Download the .dmg and drag it into Applications.",
  downloadWindowsHint: "Download the .exe installer and run it.",
  downloadLinuxHint: "Download and extract the .tar.gz to find the executable and install script.",
  downloadMeta: "GPL-3.0 · 0.1.2 beta",

  releasesEyebrow: "Release history",
  releasesTitle: "What’s new",
  releasesLatest: "Latest",
  releasesSource: "View the release data",
  releasesPageText:
    "Every published version is written down here: what it changed, and when it came out.",
  releasesViewAll: "See the whole release history",
  releasesTeaserText: "What the newest version changed. The whole history has a page of its own.",
  releasesBackHome: "Back to the home page",

  faqTitle: "Frequently asked questions",
  faq1q: "Does it change my projects?",
  faq1a:
    "No. It is strictly read-only: no edits, no commits, no pulls, no branch switching. The git history is only read out to show you — delete the whole directory and it simply drops out of the list.",
  faq2q: "Does it need the network?",
  faq2a:
    "No. Stack detection, icons and README rendering all happen on your machine. After the first launch, the whole app works offline.",
  faq3q: "Which systems are supported?",
  faq3a:
    "macOS (Apple Silicon and Intel), Windows (x64 and arm64) and Linux (x64 and arm64) all have ready-made installers — pick your platform in the download section above.",
  faq4q: "What about teams and licences?",
  faq4a: "Individuals and teams can use RepoOtter under the GPL-3.0 license.",
  faq5q: "How does RepoOtter identify a project’s tech stack?",
  faq5a: "RepoOtter checks manifests such as package.json, go.mod, and pom.xml alongside source files to identify languages and frameworks.",
  faq6q: "Will it delete my files?",
  faq6a:
    "No. The reclaimable space and system cleanup views only do the accounting: duplicate projects, untouched projects and cache directories are counted, and what to delete — and how — is up to you.",
  faq7q: "Are the labels fixed?",
  faq7a:
    "No. You name them, and pick the icon and colour. You can also write rules that label projects by the owner of the repository (the same on github, gitee and gitlab).",
  faq8q: "Will it slow the machine down?",
  faq8a: "Scans run in the background. You can check progress or cancel at any time.",

  footerDesc: "Browse local Git repositories, tech stacks, commit history, and disk usage.",
  footerLicense: "Released under the GPL-3.0 licence · © 2026 RepoOtter",
  footerOssTitle: "Open source it uses",
  footerOssNote: "Every library, with its licence and what it is for, is listed in the app's About page.",
  ossMygo: "desktop framework",
  ossGoGit: "reads local git history",
  ossGoEnry: "detects languages offline",
  ossReactVite: "interface",
  ossD3: "space treemap",
  ossMaterial: "file and folder icons",
  ossSimpleIcons: "editor logos",
  ossMarked: "renders READMEs",
};

/** The languages the site speaks. */
export type Lang = "zh-CN" | "en-US";

/** TITLES are the titles of the pages, one per language. The release
 *  history has a page of its own, and so a title of its own. */
export const TITLES: Record<Lang, string> = {
  "zh-CN": "獭库 RepoOtter · 本地 Git 仓库管理",
  "en-US": "RepoOtter · Manage local Git repositories",
};

/** RELEASE_TITLES are the titles of the page of the release history. */
export const RELEASE_TITLES: Record<Lang, string> = {
  "zh-CN": "更新记录 · 獭库 RepoOtter",
  "en-US": "Release history · RepoOtter",
};

/** LANGUAGES are the languages, with the name they are called by. */
export const LANGUAGES: { key: Lang; label: string; short: string }[] = [
  { key: "zh-CN", label: "简体中文", short: "中" },
  { key: "en-US", label: "English", short: "EN" },
];

/** translate gives the text of a key in a language. */
export function translate(lang: Lang, key: MessageKey): string {
  if (lang === "en-US") return en[key] ?? zh[key];
  return zh[key];
}
