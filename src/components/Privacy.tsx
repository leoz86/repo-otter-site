import { useI18n } from "../i18n";

export function Privacy() {
  const { t } = useI18n();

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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          <div className="p-6 rounded-2xl bg-white border border-slate-200/90 dark:bg-[#121216] dark:border-zinc-800">
            <div className="text-xs font-mono font-bold text-indigo-600 dark:text-indigo-400 mb-2">
              01 / READ-ONLY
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
              02 / 100% OFFLINE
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
              03 / NATIVE 9.8MB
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
