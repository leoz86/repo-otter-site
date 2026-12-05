import { Link } from "react-router-dom";
import { ArrowLeft, BarChart3, CheckCircle2, Globe, HardDrive, Lock, ShieldCheck } from "lucide-react";
import { useI18n } from "../i18n";

export function PrivacyPage() {
  const { lang, lp, t } = useI18n();
  const isZh = lang === "zh";

  return (
    <main className="relative pt-28 pb-24 sm:pt-36 overflow-hidden">
      <div className="absolute inset-0 hero-pattern pointer-events-none" />
      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          to={lp("/")}
          className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400 transition-colors mb-4"
        >
          <ArrowLeft size={13} />
          <span>{t("releasesBackHome")}</span>
        </Link>

        <div className="pb-8 border-b border-slate-200/80 dark:border-zinc-800/80">
          <span className="text-xs font-mono font-bold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">
            PRIVACY &amp; NETWORK USAGE
          </span>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {isZh ? "隐私与联网使用说明" : "Privacy & Network Usage Policy"}
          </h1>
          <p className="mt-3 text-sm leading-7 text-slate-600 dark:text-zinc-400 max-w-2xl">
            {isZh
              ? "獭库 RepoOtter 是一款以「本地优先、透明克制」为设计底线的开源桌面应用。本页明确列出应用在本机访问了什么、保存了什么，以及全部可能的联网行为。"
              : "RepoOtter is an open-source, local-first desktop app. This page documents exactly what stays on your machine and every possible outbound network request."}
          </p>
        </div>

        <div className="mt-10 space-y-8">
          {/* 1. 零收集声明 */}
          <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6">
            <div className="flex items-center gap-2.5 mb-3">
              <Lock size={17} className="text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {isZh ? "一、我们绝不收集的数据" : "1. What We Never Collect"}
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              {(isZh
                ? [
                    "不要求注册或登录账号，不生成任何设备指纹或用户追踪 ID。",
                    "不接入任何第三方统计 SDK、崩溃上报或广告埋点（零遥测）。",
                    "绝不上传你的源代码、README、Git 提交历史、远程仓库地址、本地目录路径或 .env 文件内容。",
                  ]
                : [
                    "No sign-up, login, device fingerprinting, or user tracking IDs.",
                    "No third-party analytics SDKs, crash telemetry, or ad trackers (zero telemetry).",
                    "Never uploads your source code, READMEs, Git history, remote URLs, local paths, or .env files.",
                  ]
              ).map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 size={15} className="text-emerald-500 mt-1 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* 2. 全部联网行为明细表 */}
          <section className="rounded-2xl border border-indigo-200 dark:border-indigo-500/30 bg-white dark:bg-[#121216] p-6">
            <div className="flex items-center gap-2.5 mb-3">
              <Globe size={17} className="text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {isZh ? "二、全部可能的联网场景（透明披露）" : "2. All Outbound Network Requests"}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mb-4 leading-relaxed">
              {isZh
                ? "在完全断网环境下，RepoOtter 的扫描、空间分析、依赖索引、命令面板与安全清理均可 100% 正常运行。仅以下场景会发起联网请求："
                : "Scanning, space analysis, dependency indexing, the Command Palette, and safe Trash cleanup all work 100% air-gapped. Outbound requests only occur in these cases:"}
            </p>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-zinc-800 text-slate-500 dark:text-zinc-400 font-mono text-xs">
                    <th className="py-2.5 pr-4">{isZh ? "场景" : "Purpose"}</th>
                    <th className="py-2.5 pr-4">{isZh ? "触发方式" : "Trigger"}</th>
                    <th className="py-2.5 pr-4">{isZh ? "请求目标与内容" : "Endpoint & Payload"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-zinc-800/80 text-slate-700 dark:text-zinc-300">
                  <tr>
                    <td className="py-3 pr-4 font-semibold whitespace-nowrap">
                      {isZh ? "自动更新 / 检查更新" : "Auto-Update / Version Check"}
                    </td>
                    <td className="py-3 pr-4">
                      {isZh ? "用户在「关于」页主动点击检查或安装更新" : "User clicks Check/Install Update in About"}
                    </td>
                    <td className="py-3 pr-4 leading-relaxed">
                      {isZh
                        ? "只读 GET https://static.repootter.dev/versions.json 及对应平台的 Ed25519 签名更新清单与归档包；不附带任何本地仓库或用户标识。"
                        : "Read-only GET to static.repootter.dev/versions.json and Ed25519-signed update manifests/archives; no local project or identity data sent."}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold whitespace-nowrap">
                      {isZh ? "安全漏洞信息获取" : "Security Vulnerability Advisories"}
                    </td>
                    <td className="py-3 pr-4">
                      {isZh ? "仅当启用/主动查询依赖安全漏洞时" : "Only when vulnerability checks are triggered/enabled"}
                    </td>
                    <td className="py-3 pr-4 leading-relaxed">
                      {isZh
                        ? "仅提交公开开源依赖的包名与版本号以获取公开安全漏洞通告（CVE/OSV），绝不发送项目源码、私有包代码、环境变量或本地文件路径。"
                        : "Queries public vulnerability advisories using only public package names/versions; never transmits source code, private packages, env vars, or local paths."}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3 pr-4 font-semibold whitespace-nowrap">
                      {isZh ? "打开外部网页链接" : "External Web Links"}
                    </td>
                    <td className="py-3 pr-4">
                      {isZh ? "用户主动点击远程仓库地址或 README 外链" : "User clicks a remote URL or README link"}
                    </td>
                    <td className="py-3 pr-4 leading-relaxed">
                      {isZh
                        ? "仅校验为 http(s) 协议后直接交给系统默认浏览器打开，应用内不做拦截跳转或点击统计。"
                        : "Validated as http(s) and handed directly to your system browser with zero tracking or redirect proxies."}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* 3. 本地数据存储与清理安全 */}
          <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6">
            <div className="flex items-center gap-2.5 mb-3">
              <HardDrive size={17} className="text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {isZh ? "三、本地数据存储与文件系统边界" : "3. Local Storage & Filesystem Boundaries"}
              </h2>
            </div>
            <div className="space-y-3 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              <p>
                {isZh
                  ? "所有扫描目录、标签、自动标签规则、备注、置顶、排除子目录、自定义打开方式及扫描缓存均只保存在本机应用数据目录的单一 JSON 文件（state.json）中，随时可通过「关于 → 备份与换机迁移」导出，或直接删除该文件彻底清除。"
                  : "All scan folders, tags, rules, notes, pins, excludes, custom openers, and scan caches live solely in a local JSON file (state.json) inside your OS user data directory. Export anytime or delete the file to wipe all state."}
              </p>
              <p>
                {isZh
                  ? "执行绿灯空间清理时，RepoOtter 仅针对独立安全白名单内的可重建目录（且通过清单校验与 Git 跟踪文件只读检查），经你二次确认后移入操作系统废纸篓/回收站，不执行不可逆的静默删除。"
                  : "Green-light cleanup only targets whitelisted regeneratable directories verified by manifest and read-only git-tracked checks, requires explicit confirmation, and always moves items to the OS Trash/Recycle Bin."}
              </p>
            </div>
          </section>

          {/* 4. 官方网站访问统计说明 (Umami) */}
          <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6">
            <div className="flex items-center gap-2.5 mb-3">
              <BarChart3 size={17} className="text-indigo-600 dark:text-indigo-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {isZh ? "四、官方网站（repootter.dev）访问统计说明" : "4. Website Analytics (repootter.dev Only)"}
              </h2>
            </div>
            <div className="space-y-3 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              <p>
                {isZh
                  ? "请注意区分「桌面端应用」与「官方网站」：RepoOtter 桌面客户端完全零遥测，不内置任何统计代码；而官方网站（repootter.dev）仅用于展示与分发安装包，为了解页面访问量与各平台下载趋势，官网接入了开源、无 Cookie 的 Umami Cloud（cloud.umami.is）进行聚合访问统计。"
                  : "Please distinguish between the desktop app and this website: the RepoOtter desktop app has strictly zero telemetry or analytics. Only the marketing website (repootter.dev) uses privacy-focused, cookie-free Umami Cloud (cloud.umami.is) to measure aggregate page views and referrals."}
              </p>
              <ul className="space-y-2 text-xs sm:text-sm">
                {(isZh
                  ? [
                      "不写入任何浏览器 Cookie 或本地追踪标识，不进行跨站追踪。",
                      "仅收集匿名聚合指标（访问页面路径、来源域名、浏览器/操作系统类型及大致国家/地区），不收集个人身份信息。",
                      "可使用任意浏览器隐私模式或拦截插件阻止 cloud.umami.is，不影响官网下载与阅读。",
                    ]
                  : [
                      "Sets no cookies or persistent tracking identifiers and performs no cross-site tracking.",
                      "Collects only anonymized aggregate metrics (page URL, referrer, OS/browser type, country)—never personally identifiable information.",
                      "Blocking cloud.umami.is via ad/tracker blockers does not affect browsing or downloading.",
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 size={14} className="text-emerald-500 mt-1 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 5. 开源审计 */}
          <section className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6">
            <div className="flex items-center gap-2.5 mb-3">
              <ShieldCheck size={17} className="text-emerald-500" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {isZh ? "五、开源透明与社区审计" : "5. Open-Source Auditability"}
              </h2>
            </div>
            <p className="text-sm text-slate-600 dark:text-zinc-300 leading-relaxed">
              {isZh
                ? "RepoOtter 以 GNU GPL v3 协议完整开源。任何开发者均可直接审查源码中的全部扫描逻辑、白名单规则与网络请求调用，也可使用官方发布的 MD5SUMS / SHA256SUMS 校验安装包完整性。"
                : "RepoOtter is fully open-source under GNU GPL v3. Anyone can audit every scanner, whitelist check, and network request in the repository, and verify downloads with our published MD5SUMS / SHA256SUMS."}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href="https://github.com/leoz86/repo-otter"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                {isZh ? "在 GitHub 审查源码" : "Audit Source on GitHub"}
              </a>
              <Link
                to={lp("/#download")}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-zinc-200 hover:border-indigo-400 transition-colors"
              >
                {t("navCta")}
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
