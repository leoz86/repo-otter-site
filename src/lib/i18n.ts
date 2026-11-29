/** The text of the site. The Chinese one is the source; the others follow
 *  it key by key, so a missing translation is a compile error. */
export const zh = {
  // 品牌
  brand: "獭库",

  // 导航
  navFeatures: "功能",
  navInterface: "界面",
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
  heroBadge: "macOS · Windows · Linux · 完全离线",
  heroTitle1: "你电脑上有哪些项目？",
  heroTitle2: "一眼看全。",
  heroText:
    "獭库扫一遍你指定的目录，把每个项目的名字、体积、技术栈、README、目录结构和提交记录摆到一张桌子上；看完还能算清能腾出多少空间。数据只在你本机，不上传、不联网。",
  heroCta1: "下载安装包",
  heroCta2: "看看它能做什么",
  heroMeta: "版本 0.1.0 beta · 六个平台的安装包 · 无需安装依赖",
  heroStat1k: "十几 MB",
  heroStat1v: "每个平台的安装包，装完即用",
  heroStat2k: "0 次",
  heroStat2v: "网络请求，看你的项目",
  heroStat3k: "11 种",
  heroStat3v: "编辑器，一键打开项目",
  heroStat4k: "4 种",
  heroStat4v: "界面语言，含繁中与日文",
  heroFoot: "开源，GPL-3.0 协议 —— 用到的每一个库都在「关于」页里列着",

  // 功能
  featuresEyebrow: "功能",
  featuresTitle: "散在磁盘里的项目，收进一张桌子",
  featuresText:
    "不用再翻 Finder 找文件夹，也不用一个个 clone 下来看。獭库把「这个目录里有什么、各占多少、是什么技术、谁在维护」一次说清。",
  feature1t: "指一个目录，它去找项目",
  feature1d:
    "自动认出每个目录是不是 git 仓库：仓库名、分支、远程地址、最后改动时间都给你。扫描是异步的，带进度条，随时可以取消。",
  feature2t: "体积算到每一类",
  feature2d:
    "源码、依赖包、构建产物、.git、缓存与杂项分开算，treemap 一眼看出谁最占地方，还能逐层往下钻。",
  feature3t: "技术栈离线识别",
  feature3d:
    "读清单文件，再配合 go-enry 判断语言与框架，全程不调用任何线上服务。项目里的模型文件会单独标出来。",
  feature4t: "目录结构带图标",
  feature4d:
    "按目录树展开每一项多大，文件与文件夹图标用 Material Icon Theme，离线内置，不下载字体也不请求图标。",
  feature5t: "提交记录读本地仓库",
  feature5d:
    "左边分支、右边提交，一眼分清「仅本地」和「已推送」，还告诉你领先落后几个提交。全程只读，不动你的仓库。",
  feature6t: "能清出多少空间",
  feature6d:
    "可回收空间跟着你选的目录走：重复的项目、很久没提交的项目、最大的文件，一页看完。",
  feature7t: "整台机器的账",
  feature7d:
    "系统清理单独一页：跨目录的重复仓库，加上 npm、Go 模块、Gradle 这些只进不出的缓存目录。",
  feature8t: "标签有图标，也会自动贴",
  feature8d:
    "标签由你自己定义：名字、图标、颜色。还能写规则，按仓库归属的用户名自动给项目贴标签。",
  feature9t: "换个编辑器打开",
  feature9d:
    "自动探出本机装了哪些编辑器，一键用 VS Code、Cursor、Zed、IDEA、WebStorm 打开当前项目，每个编辑器都带自己的图标。",

  // 界面
  uiEyebrow: "界面",
  uiTitle1: "三栏布局，",
  uiTitle2: "左边是导航，右边是详情",
  uiText:
    "像邮件客户端一样：左边收件箱式的导航，中间一列项目，右边常驻详情。选中即展开，不用来回跳。",
  uiPoint1t: "左边收窄，中间定宽",
  uiPoint1d: "导航 196px 可以收成一条图标栏；项目列固定 440px，详情铺满剩下的宽度。",
  uiPoint2t: "卡片与列表两种看法",
  uiPoint2d:
    "卡片模式每行一张，看整体；列表模式看细节更密。序号用带底色的徽标，一眼数得清。",
  uiPoint3t: "标签有自己的图标",
  uiPoint3d:
    "标签不再只是几个色点：新建时挑图标、选颜色，图标跟着项目出现在卡片和详情里。",
  uiImgAlt: "獭库的三栏界面：左侧导航、中间项目卡片、右侧项目详情",

  // 空间分析
  spaceEyebrow: "空间分析",
  spaceTitle1: "谁占地方，",
  spaceTitle2: "一张图就看明白",
  spaceText:
    "跟着导航里选中的目录走：没选目录时统计全部，选了哪个目录就只看那一个，和项目列表一个口径。",
  spacePoint1t: "体积拆成六类",
  spacePoint1d:
    "源码、依赖包、构建产物、版本库、IDE 配置、缓存与杂项分开算，一眼看出能清哪里。",
  spacePoint2t: "只列前 15 名",
  spacePoint2d:
    "排行逐条列出最大的 15 个，其余合成一句汇总；treemap 也只画前 15 个，不会让合并出来的「其他」冒充第一名。",
  spacePoint3t: "三种口径",
  spacePoint3d: "按目录、按分类、按语言三种看法随时切换，图例也跟着一起本地化。",
  spaceImgAlt: "RepoOtter 的空间分析：treemap 与占用排行并排",

  // 可回收空间
  reclaimEyebrow: "可回收空间",
  reclaimTitle1: "看完之后，",
  reclaimTitle2: "还能清出多少",
  reclaimText:
    "空间分析页的第二个页签，讲的是这个范围里能腾出多少空间。分析在后台跑，有进度，随时能停。",
  reclaimPoint1t: "重复的项目",
  reclaimPoint1d:
    "同一个仓库在几个地方各存了一份，按仓库地址归并（ssh 与 https 都认），留最近动过的那份。",
  reclaimPoint2t: "久未动过的项目",
  reclaimPoint2d:
    "超过半年没有提交的项目会被点出来；没有远程仓库的额外标一个「仅本机」，提醒你代码只在这一台机器上。",
  reclaimPoint3t: "最大的文件",
  reclaimPoint3d:
    "排在前面的往往是模型权重、录屏和打包产物，占地方的元凶常常就藏在几个文件里。",
  reclaimImgAlt: "RepoOtter 的可回收空间：重复项目、久未动过的项目和最大的文件",

  // 系统清理
  cleanupEyebrow: "系统清理",
  cleanupTitle1: "整台机器上，",
  cleanupTitle2: "还有什么能清",
  cleanupText:
    "独立的一个页签，讲的是机器本身：跨目录找重复的仓库，再把那些只进不出的缓存目录列出来。",
  cleanupPoint1t: "跨目录的重复项目",
  cleanupPoint1d:
    "同一个仓库在「工作区」和「归档区」各有一份，这里能看到每一份在哪里、留哪一份。",
  cleanupPoint2t: "系统的缓存目录",
  cleanupPoint2d:
    "npm、Go 模块、Gradle、Maven、pip、Xcode 编译缓存…… 都是能随时删、需要时会重新下载的东西。",
  cleanupPoint3t: "只报告，不动手",
  cleanupPoint3d: "獭库不删你的任何文件，只把账算给你看，删不删由你决定。",
  cleanupImgAlt: "獭库的系统清理：跨目录的重复项目与系统缓存",

  // 标签规则
  rulesEyebrow: "自动标签规则",
  rulesTitle1: "一类项目，",
  rulesTitle2: "自动归一类",
  rulesText: "标签可以手打，也可以交给规则来打。写好关键词，命中的项目自动戴上标签。",
  rulesPoint1t: "按仓库归属的用户名",
  rulesPoint1d:
    "github、gitee、gitlab 的用户名结构一样，写一次规则就都认：仓库属于「acme」就算公司项目。",
  rulesPoint2t: "多个关键词是「或」",
  rulesPoint2d:
    "写「acme, qiawen」命中任意一个即可，所以个人参与的开源项目不会被误判。",
  rulesPoint3t: "改完立刻生效",
  rulesPoint3d:
    "规则随时改，不用重新扫描；手动去掉的标签也不会再被规则贴回来。",
  rulesImgAlt: "RepoOtter 的自动标签规则：选标签、选匹配位置、写关键词",

  // 打开方式
  editorsEyebrow: "打开方式",
  editorsTitle1: "看完了，直接",
  editorsTitle2: "用喜欢的编辑器打开",
  editorsText:
    "不用切窗口再找路径。獭库会探出本机装了哪些编辑器，一键把当前项目递过去。",
  editorsPoint1t: "每个编辑器都有自己的图标",
  editorsPoint1d:
    "VS Code、Cursor、Zed、IDEA、WebStorm、PyCharm、GoLand、RubyMine、Android Studio、Xcode、Sublime Text，离线内置品牌图标。",
  editorsPoint2t: "装了的排前面",
  editorsPoint2d: "先查命令行再查应用目录，没装的置灰标注「未安装」，一眼知道本机有什么。",
  editorsPoint3t: "命令行交给编辑器",
  editorsPoint3d: "点一下就把项目目录递给编辑器的命令行，剩下的它自己来。",
  editorsImgAlt: "RepoOtter 的打开方式下拉菜单",

  // 离线与隐私
  privacyEyebrow: "离线与隐私",
  privacyTitle1: "你的项目长什么样，",
  privacyTitle2: "只有你该知道",
  privacyText:
    "一个要扫描你整个代码目录的工具，先得值得信任。所以 獭库 把「不上传、不联网、只读、不改动」当成硬性约束，而不是可以关掉的开关。",
  privacyBadge: "飞行模式下，所有功能照常可用",
  privacyItem1t: "技术栈识别不联网",
  privacyItem1d:
    "读清单文件 + go-enry 本地判断，全程不调用 GitHub API 或任何线上服务，断网也能用。",
  privacyItem2t: "图标全部内置",
  privacyItem2d:
    "文件与文件夹图标来自 Material Icon Theme，编辑器图标来自 simple-icons，都随应用打包，不在运行时下载。",
  privacyItem3t: "只读，不动你的仓库",
  privacyItem3d: "不 pull、不 push、不切分支、不改文件。历史记录只是读出来给你看。",
  privacyItem4t: "没有遥测",
  privacyItem4d: "不收集任何使用数据，不上报崩溃。你装的是一把扫本地文件的尺，仅此而已。",

  // 下载
  downloadTitle: "下载 獭库",
  downloadText:
    "每个平台的安装包都只有十几 MB，装完即用。不需要装运行时、不需要账号、不需要联网。",
  downloadMacHint: "下载 .dmg，拖进「应用程序」就能用。",
  downloadWindowsHint: "下载 .exe 安装包，双击安装。",
  downloadLinuxHint: "下载 .tar.gz，里面有可执行文件与安装脚本；也有 .deb 与 .rpm。",
  downloadMeta: "GPL-3.0 协议开源 · 技术栈识别完全离线 · 版本 0.1.0 beta",

  // 版本记录
  releasesEyebrow: "版本记录",
  releasesTitle: "每次更新写了什么",
  releasesLatest: "最新",

  // 常见问题
  faqTitle: "问得最多的几个",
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
  faq4a: "现在按 GPL-3.0 协议免费提供，个人和团队都能用。批量部署与团队授权功能正在开发，先不做购买。",
  faq5q: "技术栈识别准吗？",
  faq5a:
    "以清单文件为准（package.json、go.mod、pom.xml…），再用 go-enry 判断语言；识别不确定的扩展名会取候选集消歧。项目里的模型文件（.gguf、.safetensors 等）会另外标出来。",
  faq6q: "它会删我的文件吗？",
  faq6a:
    "不会。可回收空间和系统清理只做统计：把重复的项目、久未动的项目和缓存目录算清楚，删不删、怎么删都由你决定。",
  faq7q: "标签是写死的吗？",
  faq7a:
    "不是。标签由你自己定，名字、图标、颜色都能挑；还能写规则，按仓库归属的用户名（github、gitee、gitlab 都一样）自动给项目贴标签。",
  faq8q: "会拖慢电脑吗？",
  faq8a:
    "扫描在后台异步进行，界面不卡，还有进度和取消按钮。列表用虚拟滚动，几千个项目照样顺畅。",

  // 页脚
  footerDesc:
    "扫描本机目录里的项目：名称、占用空间、技术栈、README、目录结构与提交记录。完全离线，不上传任何数据。",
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
  navInterface: "Interface",
  navSpace: "Space",
  navReclaim: "Reclaimable space",
  navCleanup: "System cleanup",
  navRules: "Label rules",
  navEditors: "Open with",
  navPrivacy: "Offline",
  navFaq: "FAQ",
  navDownload: "Download",
  navReleases: "Releases",
  navLanguage: "Language",
  navMenu: "Menu",

  heroBadge: "macOS · Windows · Linux · fully offline",
  heroTitle1: "Which projects are on your machine?",
  heroTitle2: "All at a glance.",
  heroText:
    "RepoOtter walks the directories you point it at and lays out every project — name, size, stack, README, tree and commit history — on one table. Then it tells you how much space you could get back. Your data never leaves the machine.",
  heroCta1: "Download",
  heroCta2: "See what it does",
  heroMeta: "Version 0.1.0 beta · installers for six platforms · nothing to install first",
  heroStat1k: "A dozen MB",
  heroStat1v: "per platform, ready to run",
  heroStat2k: "0",
  heroStat2v: "network requests about your code",
  heroStat3k: "11",
  heroStat3v: "editors you can open projects in",
  heroStat4k: "4",
  heroStat4v: "interface languages, incl. Chinese and Japanese",
  heroFoot:
    "Open source under the GPL-3.0 licence — every library it uses is listed in the app's About page",

  featuresEyebrow: "Features",
  featuresTitle: "The projects scattered across your disk, on one table",
  featuresText:
    "No more hunting through Finder for folders, no cloning each one just to peek. RepoOtter answers, in one pass: what is in here, what each thing weighs, what it is built with, and who keeps it.",
  feature1t: "Point at a directory, it finds the projects",
  feature1d:
    "It recognises which directories are git repositories and tells you the repository name, the branch, the remote and when it last changed. The scan runs in the background, with progress and a cancel button.",
  feature2t: "Size, broken down by kind",
  feature2d:
    "Source, dependencies, build output, .git, caches and leftovers are counted apart. The treemap shows who is taking the space, and you can drill down from there.",
  feature3t: "Stack detection, offline",
  feature3d:
    "Manifest files plus go-enry decide the language and the frameworks — no service is ever called. Model weights inside a project are flagged separately.",
  feature4t: "A tree with real icons",
  feature4d:
    "Every entry is measured inside a directory tree. File and folder icons come from Material Icon Theme, bundled in — no font to download, no icon to request.",
  feature5t: "Commit history, read locally",
  feature5d:
    "Branches on the left, commits on the right, telling local-only from pushed at a glance, plus how many commits you are ahead or behind. Strictly read-only.",
  feature6t: "How much space you could get back",
  feature6d:
    "The reclaimable view follows the directory you picked: duplicate projects, ones nobody has touched in months, and the biggest files — on one page.",
  feature7t: "The whole machine, accounted for",
  feature7d:
    "System cleanup is its own page: repositories duplicated across directories, plus the caches that only ever grow — npm, Go modules, Gradle and the rest.",
  feature8t: "Labels with icons, and rules to apply them",
  feature8d:
    "You name the labels, pick the icon and the colour. Rules can label projects for you, matching on the owner of the repository.",
  feature9t: "Open it in the editor you like",
  feature9d:
    "It finds out which editors you have installed and hands the current project to VS Code, Cursor, Zed, IDEA, WebStorm or any other — each with its own logo.",

  uiEyebrow: "Interface",
  uiTitle1: "Three columns,",
  uiTitle2: "navigation left, details right",
  uiText:
    "Like a mail client: an inbox-style navigation on the left, a column of projects in the middle, details that stay open on the right. Pick something and it opens — no jumping back and forth.",
  uiPoint1t: "Narrow on the left, fixed in the middle",
  uiPoint1d:
    "The navigation folds down to a strip of icons from its 196px; the project column stays at 440px, and the details take everything left over.",
  uiPoint2t: "Cards or a list",
  uiPoint2d:
    "Cards show the shape of things at a glance; the list packs more detail per screen. The numbers sit in tinted badges, so you can count them without reading.",
  uiPoint3t: "Labels get their own icons",
  uiPoint3d:
    "A label is no longer a coloured dot: give it an icon and a colour when you make it, and it follows the project onto its card and into its details.",
  uiImgAlt: "RepoOtter's three-column interface: navigation left, project cards in the middle, details on the right",

  spaceEyebrow: "Space",
  spaceTitle1: "Who is taking the space,",
  spaceTitle2: "one chart says it",
  spaceText:
    "It follows the directory you picked in the navigation: everything you scanned, or just the one you are looking at — the same scope as the project list.",
  spacePoint1t: "Six kinds of size",
  spacePoint1d:
    "Source, dependencies, build output, version control, editor settings and caches are counted apart, so it is clear what can be cleaned.",
  spacePoint2t: "Only the top 15",
  spacePoint2d:
    "The ranking lists the fifteen biggest entries one by one and sums the rest in a single line. The treemap draws the same fifteen — a lumped-together “other” never gets to pose as the winner.",
  spacePoint3t: "Three ways to look",
  spacePoint3d: "By directory, by category or by language, switched at any time — and the legend is translated along with it.",
  spaceImgAlt: "RepoOtter's space analysis: a treemap next to the ranking",

  reclaimEyebrow: "Reclaimable space",
  reclaimTitle1: "After the look,",
  reclaimTitle2: "how much can go",
  reclaimText:
    "The second tab of the space view answers how much room this scope could give back. It runs in the background, with progress, and you can stop it.",
  reclaimPoint1t: "Projects you have twice",
  reclaimPoint1d:
    "The same repository sitting in several places, matched by its remote (ssh and https both count). The one touched last is the one to keep.",
  reclaimPoint2t: "Projects nobody has touched",
  reclaimPoint2d:
    "Anything without a commit in half a year is pointed out — and a project with no remote is marked “local only”, because that code exists on one machine and nowhere else.",
  reclaimPoint3t: "The biggest files",
  reclaimPoint3d:
    "The list usually starts with model weights, screen recordings and build artefacts. The thing eating your disk is often hiding in a handful of files.",
  reclaimImgAlt: "RepoOtter's reclaimable space: duplicate projects, untouched projects and the biggest files",

  cleanupEyebrow: "System cleanup",
  cleanupTitle1: "On the whole machine,",
  cleanupTitle2: "what else can go",
  cleanupText:
    "A page of its own, about the machine itself: repositories duplicated across directories, and the cache directories that only ever grow.",
  cleanupPoint1t: "Duplicates across directories",
  cleanupPoint1d:
    "One repository in both your workspace and your archive — here you can see every copy and which one is worth keeping.",
  cleanupPoint2t: "The system caches",
  cleanupPoint2d:
    "npm, Go modules, Gradle, Maven, pip, Xcode build caches… all of them can be deleted at any time and are downloaded again when needed.",
  cleanupPoint3t: "It reports, it never deletes",
  cleanupPoint3d:
    "RepoOtter does not delete a single file of yours. It does the accounting; what to delete, and how, is your call.",
  cleanupImgAlt: "RepoOtter's system cleanup: repositories duplicated across directories and system caches",

  rulesEyebrow: "Automatic label rules",
  rulesTitle1: "One kind of project,",
  rulesTitle2: "filed on its own",
  rulesText:
    "You can type labels by hand, or let rules do it. Write the keywords and the matching projects get labelled automatically.",
  rulesPoint1t: "Match on the repository owner",
  rulesPoint1d:
    "github, gitee and gitlab all name owners the same way, so one rule covers them: a repository owned by “acme” is a company project.",
  rulesPoint2t: "Several keywords mean “or”",
  rulesPoint2d:
    "Write “acme, qiawen” and either one matches — so an open source project you contribute to is never filed wrongly.",
  rulesPoint3t: "Changes take effect at once",
  rulesPoint3d:
    "Rules can be changed any time, with no rescan. And a label you remove by hand does not come back.",
  rulesImgAlt: "RepoOtter's automatic label rules: choose a label, where to match, and the keywords",

  editorsEyebrow: "Open with",
  editorsTitle1: "Seen enough?",
  editorsTitle2: "Open it in your editor",
  editorsText:
    "No window switching, no hunting for paths. RepoOtter finds out which editors you have and hands the project straight over.",
  editorsPoint1t: "Every editor has its own logo",
  editorsPoint1d:
    "VS Code, Cursor, Zed, IDEA, WebStorm, PyCharm, GoLand, RubyMine, Android Studio, Xcode, Sublime Text — the logos are bundled in.",
  editorsPoint2t: "Installed ones first",
  editorsPoint2d:
    "It checks the command line and then the application folders; the ones you do not have are dimmed and marked, so you can see what is there.",
  editorsPoint3t: "The command line does the work",
  editorsPoint3d: "One click passes the project folder to the editor's command line; the rest is up to the editor.",
  editorsImgAlt: "RepoOtter's “Open with” menu",

  privacyEyebrow: "Offline & privacy",
  privacyTitle1: "What your projects look like",
  privacyTitle2: "is your business alone",
  privacyText:
    "A tool that walks your entire code directory has to be worth trusting first. So RepoOtter treats “no upload, no network, read-only, no changes” as hard constraints — not switches you can turn off.",
  privacyBadge: "In flight mode, everything still works",
  privacyItem1t: "Stack detection never goes online",
  privacyItem1d:
    "Manifest files and go-enry decide everything locally. No GitHub API, no online service — it works with the cable unplugged.",
  privacyItem2t: "Every icon is bundled",
  privacyItem2d:
    "File and folder icons come from Material Icon Theme, editor logos from simple-icons. Both ship with the app; nothing is fetched at runtime.",
  privacyItem3t: "Read-only, your repo untouched",
  privacyItem3d:
    "No pull, no push, no branch switching, no edits. The history is only read out to show you.",
  privacyItem4t: "No telemetry",
  privacyItem4d:
    "No usage data, no crash reports. What you install is a ruler for measuring local files, and that is all.",

  downloadTitle: "Download RepoOtter",
  downloadText:
    "Every platform's installer is a dozen megabytes or so, and it runs as soon as it is installed. No runtime to set up, no account, no network.",
  downloadMacHint: "Download the .dmg and drag it into Applications.",
  downloadWindowsHint: "Download the .exe installer and run it.",
  downloadLinuxHint: "Download the .tar.gz — it has the executable and an install script; .deb and .rpm are there too.",
  downloadMeta: "Open source under the GPL-3.0 licence · stack detection is fully offline · version 0.1.0 beta",

  releasesEyebrow: "Release history",
  releasesTitle: "What changed in every release",
  releasesLatest: "Latest",

  faqTitle: "The questions we hear most",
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
  faq4a:
    "It is free under the GPL-3.0 licence, for people and teams alike. Bulk deployment and team licensing are being worked on; there is nothing to buy yet.",
  faq5q: "How accurate is the stack detection?",
  faq5a:
    "Manifest files are the source of truth (package.json, go.mod, pom.xml…), and go-enry settles the language; ambiguous extensions are resolved by taking the candidate set. Model files inside a project (.gguf, .safetensors and the like) are flagged separately.",
  faq6q: "Will it delete my files?",
  faq6a:
    "No. The reclaimable space and system cleanup views only do the accounting: duplicate projects, untouched projects and cache directories are counted, and what to delete — and how — is up to you.",
  faq7q: "Are the labels fixed?",
  faq7a:
    "No. You name them, and pick the icon and colour. You can also write rules that label projects by the owner of the repository (the same on github, gitee and gitlab).",
  faq8q: "Will it slow the machine down?",
  faq8a:
    "The scan runs in the background, so the interface stays responsive, with progress and a cancel button. The list is virtual-scrolled, so thousands of projects scroll smoothly.",

  footerDesc:
    "Scans the projects in your local directories: name, size, stack, README, tree and commit history. Fully offline — nothing is uploaded.",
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

/** TITLES are the titles of the page, one per language. */
export const TITLES: Record<Lang, string> = {
  "zh-CN": "獭库 RepoOtter · 扫一眼你电脑上所有的项目",
  "en-US": "RepoOtter · every project on your machine at a glance",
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
