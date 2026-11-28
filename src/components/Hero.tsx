import { Download, Sparkles } from "lucide-react";
import { Reveal } from "./Reveal";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 pb-16 sm:pt-36">
      {/* 背景：一点点光晕，让首屏不空。 */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px]"
        style={{
          background:
            "radial-gradient(900px 380px at 50% -60px, rgb(79 70 229 / 0.16), transparent 70%), radial-gradient(600px 300px at 85% 60px, rgb(14 165 233 / 0.10), transparent 70%)",
        }}
      />
      <div className="grain pointer-events-none absolute inset-0 -z-10 opacity-60" />

      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel px-3 py-1 text-[12px] text-muted">
              <Sparkles size={12} className="text-accent" />
              macOS · 完全离线 · MIT 协议
            </span>

            <h1 className="display mt-6 text-[40px] font-semibold sm:text-[58px]">
              你电脑上有哪些项目？
              <br />
              一眼看全。
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-[16px] leading-7 text-muted">
              RepoOtter 扫一遍你指定的目录，把每个项目的名字、体积、技术栈、README、
              目录结构和提交记录摆到一张桌子上；看完还能算清能腾出多少空间。
              数据只在你本机，不上传、不联网。
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#download"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-[15px] font-medium text-white shadow-lg shadow-accent/20 transition hover:bg-accent-deep sm:w-auto"
              >
                <Download size={16} />
                下载 macOS 版
              </a>
              <a
                href="#features"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-line-strong bg-panel px-6 py-3 text-[15px] font-medium transition hover:border-accent hover:text-accent sm:w-auto"
              >
                看看它能做什么
              </a>
            </div>

            <p className="mt-4 text-[12px] text-faint">
              版本 0.1.0 beta · 9.6 MB · Apple Silicon · 无需安装依赖
            </p>
          </div>
        </Reveal>

        <Reveal delay={120} className="mt-14">
          <div className="relative">
            <div
              className="pointer-events-none absolute inset-x-8 -bottom-6 -z-10 h-40 rounded-full opacity-60 blur-3xl"
              style={{ background: "rgb(79 70 229 / 0.22)" }}
            />
            <img
              src="./images/app-list-v4.webp"
              alt="RepoOtter 的项目列表界面：左侧导航、中间项目卡片、右侧项目详情"
              className="shot mx-auto w-full"
              width={1600}
              height={1000}
            />
          </div>
        </Reveal>

        <Reveal delay={200}>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
            {[
              { k: "27 MB", v: "单个应用文件，装完即用" },
              { k: "0 次", v: "网络请求，不联网上报" },
              { k: "11 种", v: "编辑器，一键打开项目" },
              { k: "4 种", v: "界面语言，含繁中与日文" },
              { k: "0 次", v: "网络请求，看你的项目" },
            ].map((item) => (
              <div key={item.k} className="bg-panel px-5 py-6 text-center">
                <dt className="display text-[26px] font-semibold text-accent">{item.k}</dt>
                <dd className="mt-1.5 text-[13px] text-muted">{item.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={260}>
          <p className="mt-6 text-center text-[12px] text-faint">
            开源，MIT 协议 —— 用到的每一个库都在「关于」页里列着
          </p>
        </Reveal>
      </div>
    </section>
  );
}
