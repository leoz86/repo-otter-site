import { Check } from "lucide-react";
import { Reveal } from "./Reveal";

const ITEMS = [
  {
    title: "技术栈识别不联网",
    text: "读清单文件 + go-enry 本地判断，全程不调用 GitHub API 或任何线上服务，断网也能用。",
  },
  {
    title: "图标全部内置",
    text: "文件与文件夹图标来自 Material Icon Theme，编辑器图标来自 simple-icons，都随应用打包，不在运行时下载。",
  },
  {
    title: "只读，不动你的仓库",
    text: "不 pull、不 push、不切分支、不改文件。历史记录只是读出来给你看。",
  },
  {
    title: "没有遥测",
    text: "不收集任何使用数据，不上报崩溃。你装的是一把扫本地文件的尺，仅此而已。",
  },
];

export function Privacy() {
  return (
    <section id="privacy" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="rounded-3xl border border-line bg-panel p-8 sm:p-12">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <Reveal>
              <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
                离线与隐私
              </span>
              <h2 className="display mt-3 text-[30px] font-semibold sm:text-[38px]">
                你的项目长什么样，
                <br />
                只有你该知道
              </h2>
              <p className="mt-4 text-[15px] leading-7 text-muted">
                一个要扫描你整个代码目录的工具，先得值得信任。所以 RepoOtter
                把「不上传、不联网、只读、不改动」当成硬性约束，而不是可以关掉的开关。
              </p>
              <div className="mt-8 inline-flex items-center gap-2 rounded-xl border border-line bg-canvas px-4 py-3">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-emerald-500/12 text-emerald-600">
                  <Check size={15} />
                </span>
                <span className="text-[13px] text-muted">
                  飞行模式下，所有功能照常可用
                </span>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <ul className="grid gap-4 sm:grid-cols-2">
                {ITEMS.map((item) => (
                  <li key={item.title} className="rounded-2xl border border-line bg-canvas p-5">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-accent-soft text-accent">
                      <Check size={15} />
                    </span>
                    <h3 className="mt-4 text-[14px] font-semibold">{item.title}</h3>
                    <p className="mt-1.5 text-[13px] leading-6 text-muted">{item.text}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
