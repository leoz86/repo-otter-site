import { Link } from "react-router-dom";
import { ArrowRight, Globe, ShieldCheck } from "lucide-react";
import { useI18n } from "../i18n";

export function Privacy() {
  const { lang, lp, t } = useI18n();

  return (
    <section
      id="privacy"
      className="py-20 sm:py-28 bg-[#F8FAFC] dark:bg-[#09090B] border-t border-slate-200/80 dark:border-zinc-800/80 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            ARCHITECTURE &amp; PRIVACY
          </span>
          <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {t("privTitle")}
          </h2>
          <p className="mt-3 text-slate-600 dark:text-zinc-400 text-sm sm:text-base">
            {t("privDesc")}
          </p>
        </div>

        {/* 4 大核心支柱 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 dark:bg-[#121216] dark:border-zinc-800">
            <div className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 mb-2">
              01 / READ-ONLY GIT
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
              {t("p1Title")}
            </h3>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              {t("p1Desc")}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 dark:bg-[#121216] dark:border-zinc-800">
            <div className="text-xs font-mono font-bold text-emerald-600 dark:text-emerald-400 mb-2">
              02 / REVERSIBLE TRASH
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
              {t("p2Title")}
            </h3>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              {t("p2Desc")}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 dark:bg-[#121216] dark:border-zinc-800">
            <div className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 mb-2">
              03 / TRANSPARENT NET
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
              {t("p3Title")}
            </h3>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              {t("p3Desc")}
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 dark:bg-[#121216] dark:border-zinc-800">
            <div className="text-xs font-mono font-bold text-purple-600 dark:text-purple-400 mb-2">
              04 / GPL-3.0 OSS
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white mb-2">
              {t("p4Title")}
            </h3>
            <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
              {t("p4Desc")}
            </p>
          </div>
        </div>

        {/* 联网行为透明披露摘要卡片 */}
        <div className="p-6 rounded-2xl bg-white border border-indigo-200/80 dark:bg-[#121216] dark:border-indigo-500/25 mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-zinc-800/80">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                <Globe size={16} />
              </div>
              <div>
                <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                  {lang === "zh" ? "联网行为透明清单" : "Complete Outbound Network Disclosure"}
                </h3>
                <p className="text-xs text-slate-500 dark:text-zinc-400">
                  {lang === "zh"
                    ? "桌面端零遥测（仅官网使用无 Cookie 的 Umami 统计访问量）；客户端仅以下两类场景可能联网："
                    : "Desktop app has zero telemetry (only this website uses cookie-free Umami); app outbound traffic is limited to:"}
                </p>
              </div>
            </div>
            <Link
              to={lp("/privacy")}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline shrink-0"
            >
              <span>{t("privFullLink")}</span>
              <ArrowRight size={13} />
            </Link>
          </div>

          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/70 border border-slate-200/80 dark:border-zinc-800">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-1.5">
                <ShieldCheck size={14} className="text-emerald-500 shrink-0" />
                <span>
                  {lang === "zh"
                    ? "1. 检查更新与自动更新（用户主动触发）"
                    : "1. Update Checks & Self-Update (User-Triggered)"}
                </span>
              </div>
              <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
                {lang === "zh"
                  ? "仅当你在「关于」页点击检查或安装更新时，向 static.repootter.dev 发起只读 HTTPS 请求，拉取版本记录与 Ed25519 签名更新包；不附带设备指纹或任何仓库信息。"
                  : "Only when you click Check/Install Update in About: performs read-only HTTPS GET requests to static.repootter.dev for versions.json and Ed25519-signed updates—no device ID or repo data sent."}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 dark:bg-zinc-900/70 border border-slate-200/80 dark:border-zinc-800">
              <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-1.5">
                <ShieldCheck size={14} className="text-indigo-500 shrink-0" />
                <span>
                  {lang === "zh"
                    ? "2. 安全漏洞信息获取（仅公开包名、按需查询）"
                    : "2. Security Vulnerability Advisories (Public Packages Only)"}
                </span>
              </div>
              <p className="text-slate-600 dark:text-zinc-400 leading-relaxed">
                {lang === "zh"
                  ? "涉及依赖安全漏洞查询时，仅按公开依赖包名/版本向公开安全通告数据源拉取漏洞情报，绝不发送源码正文、本地路径、私包内容或 Git 地址。"
                  : "When vulnerability advisories are queried, only public package identifiers are checked against public advisory feeds—never source code, local paths, private packages, or remotes."}
              </p>
            </div>
          </div>
        </div>

        {/* 开源技术栈价值说明 */}
        <div className="p-6 rounded-2xl bg-white border border-slate-200/90 dark:bg-[#121216] dark:border-zinc-800">
          <div className="text-xs font-mono font-bold text-slate-400 dark:text-zinc-500 uppercase tracking-wider mb-4">
            {t("ossCreditsTitle")}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 dark:bg-zinc-900 dark:border-zinc-800">
              <div className="font-mono font-bold text-indigo-600 dark:text-indigo-400 mb-1">go-git</div>
              <div className="text-slate-600 dark:text-zinc-400">{t("ossGit")}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 dark:bg-zinc-900 dark:border-zinc-800">
              <div className="font-mono font-bold text-emerald-600 dark:text-emerald-400 mb-1">go-enry</div>
              <div className="text-slate-600 dark:text-zinc-400">{t("ossEnry")}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 dark:bg-zinc-900 dark:border-zinc-800">
              <div className="font-mono font-bold text-amber-600 dark:text-amber-400 mb-1">d3-hierarchy</div>
              <div className="text-slate-600 dark:text-zinc-400">{t("ossD3")}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 dark:bg-zinc-900 dark:border-zinc-800">
              <div className="font-mono font-bold text-sky-600 dark:text-sky-400 mb-1">mygo</div>
              <div className="text-slate-600 dark:text-zinc-400">{t("ossMygo")}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 dark:bg-zinc-900 dark:border-zinc-800">
              <div className="font-mono font-bold text-purple-600 dark:text-purple-400 mb-1">Material Icons</div>
              <div className="text-slate-600 dark:text-zinc-400">{t("ossIcons")}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
