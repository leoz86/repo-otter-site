import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, Download, ExternalLink, RefreshCw, Tag } from "lucide-react";
import { useI18n } from "../i18n";
import { NOTE_LANGUAGES, RECORD } from "../lib/versions";
import { useRelease } from "../lib/release";

type NoteFilter = "current" | "all";

export function ReleasesPage() {
  const { t, lang, lp } = useI18n();
  const { record, loading, error, reload } = useRelease();
  const [noteFilter, setNoteFilter] = useState<NoteFilter>("current");

  const preferredNoteKey = lang === "en" ? "en-US" : "zh-CN";

  return (
    <main className="relative pt-28 pb-24 sm:pt-36 overflow-hidden">
      <div className="absolute inset-0 hero-pattern pointer-events-none" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[260px] bg-indigo-500/10 dark:bg-indigo-500/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* 页首标题与元信息 */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-slate-200/80 dark:border-zinc-800/80">
          <div>
            <Link
              to={lp("/")}
              className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-slate-500 hover:text-indigo-600 dark:text-zinc-400 dark:hover:text-indigo-400 transition-colors mb-4"
            >
              <ArrowLeft size={13} />
              <span>{t("releasesBackHome")}</span>
            </Link>

            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold tracking-wider text-indigo-600 dark:text-indigo-400 uppercase">
                {t("releasesEyebrow")}
              </span>
              {record && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-500/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  <span>
                    v{record.latest} ·{" "}
                    {lang === "zh"
                      ? `共 ${record.releases.length} 个版本`
                      : `${record.releases.length} releases`}
                  </span>
                </span>
              )}
            </div>

            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              {t("releasesTitle")}
            </h1>
            <p className="mt-2.5 text-sm leading-7 text-slate-600 dark:text-zinc-400 max-w-2xl">
              {t("releasesPageText")}
            </p>
          </div>

          {/* 更新说明语言视图切换 */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 border border-slate-200/90 dark:bg-zinc-900 dark:border-zinc-800 text-xs font-medium">
              <button
                type="button"
                onClick={() => setNoteFilter("current")}
                className={
                  noteFilter === "current"
                    ? "px-3 py-1.5 rounded-lg bg-white text-indigo-600 shadow-2xs font-semibold dark:bg-zinc-800 dark:text-indigo-300 cursor-pointer transition-all"
                    : "px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200 cursor-pointer transition-all"
                }
              >
                {lang === "zh" ? "中文说明" : "English"}
              </button>
              <button
                type="button"
                onClick={() => setNoteFilter("all")}
                className={
                  noteFilter === "all"
                    ? "px-3 py-1.5 rounded-lg bg-white text-indigo-600 shadow-2xs font-semibold dark:bg-zinc-800 dark:text-indigo-300 cursor-pointer transition-all"
                    : "px-3 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-200 cursor-pointer transition-all"
                }
              >
                {lang === "zh" ? "中英双语" : "Bilingual"}
              </button>
            </div>
          </div>
        </div>

        {/* 加载态骨架屏 */}
        {loading && (
          <div className="mt-10 space-y-5">
            {[1, 2, 3].map((idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-6 animate-pulse"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-5 w-24 rounded-md bg-slate-200 dark:bg-zinc-800" />
                  <div className="h-4 w-20 rounded-md bg-slate-100 dark:bg-zinc-900" />
                </div>
                <div className="space-y-2.5">
                  <div className="h-3.5 w-11/12 rounded bg-slate-100 dark:bg-zinc-800/80" />
                  <div className="h-3.5 w-4/5 rounded bg-slate-100 dark:bg-zinc-800/80" />
                  <div className="h-3.5 w-3/4 rounded bg-slate-100 dark:bg-zinc-800/80" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 加载失败提示 */}
        {!loading && error && !record && (
          <div className="mt-10 rounded-2xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-[#121216] p-8 text-center">
            <p className="text-sm font-medium text-slate-700 dark:text-zinc-300">
              {lang === "zh"
                ? "暂时无法加载远程版本记录，请检查网络后重试。"
                : "Unable to load remote release notes right now. Please try again."}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={reload}
                className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 px-4 py-2 text-xs font-semibold text-white cursor-pointer transition-colors"
              >
                <RefreshCw size={13} />
                <span>{lang === "zh" ? "重新加载" : "Retry"}</span>
              </button>
              <a
                href={RECORD}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900 px-4 py-2 text-xs font-mono text-slate-700 dark:text-zinc-300 hover:border-indigo-400 transition-colors"
              >
                <span>{t("releasesSource")}</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        )}

        {/* 渲染版本时间线 */}
        {!loading && record && (
          <div className="mt-10 relative">
            {/* 左侧时间线竖轴 */}
            <div className="hidden sm:block absolute left-[15px] top-3 bottom-3 w-px bg-slate-200 dark:bg-zinc-800" />

            <div className="space-y-6">
              {record.releases.map((release) => {
                const isLatest = release.version === record.latest;
                const languagesToShow =
                  noteFilter === "all"
                    ? NOTE_LANGUAGES
                    : NOTE_LANGUAGES.filter((l) => l.key === preferredNoteKey);

                // Fallback to all available languages if the preferred one is empty
                const effectiveLanguages = languagesToShow.some(
                  (l) => (release.notes?.[l.key]?.length ?? 0) > 0,
                )
                  ? languagesToShow
                  : NOTE_LANGUAGES;

                return (
                  <article key={release.version} className="relative sm:pl-11">
                    {/* 时间线圆点 */}
                    <span
                      className={`hidden sm:flex absolute left-2 top-6 w-4 h-4 rounded-full items-center justify-center ring-4 ring-[#F8FAFC] dark:ring-[#09090B] ${
                        isLatest
                          ? "bg-indigo-600 dark:bg-indigo-500"
                          : "bg-slate-300 dark:bg-zinc-700"
                      }`}
                    />

                    <div
                      className={`rounded-2xl border p-5 sm:p-6 transition-all ${
                        isLatest
                          ? "bg-white dark:bg-[#121216] border-indigo-300 dark:border-indigo-500/40 shadow-md shadow-indigo-600/5 dark:shadow-black/40"
                          : "bg-white dark:bg-[#121216] border-slate-200/90 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700"
                      }`}
                    >
                      {/* 版本头 */}
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-zinc-800/80">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="inline-flex items-center gap-1.5 font-mono text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                            <Tag size={15} className="text-indigo-600 dark:text-indigo-400" />
                            <span>v{release.version}</span>
                          </span>
                          {isLatest && (
                            <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-indigo-600 text-white shadow-2xs">
                              {t("releasesLatest")}
                            </span>
                          )}
                          {release.date && (
                            <span className="inline-flex items-center gap-1 font-mono text-xs text-slate-500 dark:text-zinc-400">
                              <Calendar size={12} />
                              <span>{release.date}</span>
                            </span>
                          )}
                        </div>

                        {isLatest && (
                          <Link
                            to={lp("/#download")}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 dark:bg-indigo-500/15 dark:hover:bg-indigo-500/25 dark:text-indigo-300 dark:border-indigo-500/30 transition-colors"
                          >
                            <Download size={13} />
                            <span>{t("navCta")}</span>
                          </Link>
                        )}
                      </div>

                      {/* 更新条目列表 */}
                      <div className="mt-4 space-y-4">
                        {effectiveLanguages.map((noteLang) => {
                          const notes = release.notes?.[noteLang.key] ?? [];
                          if (notes.length === 0) return null;
                          return (
                            <div key={noteLang.key}>
                              {noteFilter === "all" && (
                                <div className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 dark:bg-zinc-900 border border-slate-200/80 dark:border-zinc-800 text-[11px] font-mono font-semibold text-slate-600 dark:text-zinc-400 mb-2.5">
                                  {noteLang.label}
                                </div>
                              )}
                              <ul className="space-y-2">
                                {notes.map((note) => (
                                  <li
                                    key={note}
                                    className="flex items-start gap-2.5 text-sm leading-6 text-slate-700 dark:text-zinc-300"
                                  >
                                    <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-indigo-500/80 shrink-0" />
                                    <span>{note}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {/* 底部操作区 */}
        <div className="mt-12 pt-6 border-t border-slate-200/80 dark:border-zinc-800/80 flex flex-wrap items-center justify-between gap-4">
          <Link
            to={lp("/")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm transition-colors"
          >
            <ArrowLeft size={14} />
            <span>{t("releasesBackHome")}</span>
          </Link>

          <a
            href={RECORD}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-500 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
          >
            <span>{t("releasesSource")}</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </main>
  );
}
