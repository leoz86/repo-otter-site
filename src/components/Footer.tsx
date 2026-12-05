import { Link } from "react-router-dom";
import { useI18n } from "../i18n";
import { useRelease } from "../lib/release";

export function Footer() {
  const { t } = useI18n();
  const { versionDisplay } = useRelease();

  return (
    <footer className="bg-[#F8FAFC] dark:bg-[#09090B] border-t border-slate-200 dark:border-zinc-800/80 py-10 text-xs text-slate-500 dark:text-zinc-500 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-800 dark:text-zinc-200">RepoOtter 獭库</span>
          <span>·</span>
          <span className="font-mono">{versionDisplay} · GPL-3.0</span>
        </div>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href="https://github.com/leoz86/repo-otter"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            GitHub
          </a>
          <Link
            to="/releases"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            {t("footReleases")}
          </Link>
          <Link
            to="/privacy"
            className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            {t("footPrivacy")}
          </Link>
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
    </footer>
  );
}
