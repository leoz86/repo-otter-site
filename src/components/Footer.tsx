import { Link } from "react-router-dom";
import { useI18n } from "../i18n";
import { useRelease } from "../lib/release";

export function Footer() {
  const { lang, lp, t } = useI18n();
  const { versionDisplay } = useRelease();
  const isZh = lang === "zh";

  return (
    <footer className="bg-[#F8FAFC] dark:bg-[#09090B] border-t border-slate-200 dark:border-zinc-800/80 py-10 text-xs text-slate-500 dark:text-zinc-500 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <Link to={lp("/")} className="inline-flex items-center group" aria-label="RepoOtter 獭库">
              <img
                src="/images/logo-lockup-light.webp"
                alt="RepoOtter 獭库"
                className="h-9 w-auto block dark:hidden select-none group-hover:scale-[1.02] transition-transform"
              />
              <img
                src="/images/logo-lockup-dark.webp"
                alt="RepoOtter 獭库"
                className="h-9 w-auto hidden dark:block select-none group-hover:scale-[1.02] transition-transform"
              />
            </Link>
            <span className="font-mono text-slate-400 dark:text-zinc-500">
              {versionDisplay} · GPL-3.0
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              to={lp("/clean-dev-cache")}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              {isZh ? "开发缓存清理" : "Clean Dev Caches"}
            </Link>
            <Link
              to={lp("/disk-space-analyzer")}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              {isZh ? "Treemap 空间分析" : "Disk Analyzer"}
            </Link>
            <Link
              to={lp("/vs/npkill-wiztree")}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              {isZh ? "工具对比" : "vs npkill & WizTree"}
            </Link>
            <Link
              to={lp("/releases")}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              {t("footReleases")}
            </Link>
            <Link
              to={lp("/privacy")}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              {t("footPrivacy")}
            </Link>
            <a
              href="https://github.com/leoz86/repo-otter"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://github.com/leoz86/repo-otter/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
            >
              {t("footIssues")}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
