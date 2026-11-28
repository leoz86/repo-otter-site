import { Apple, Download } from "lucide-react";
import { Reveal } from "./Reveal";

export function DownloadSection() {
  return (
    <section id="download" className="py-20 sm:py-24">
      <div className="mx-auto max-w-4xl px-5">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-14 text-center sm:px-14">
            <div
              className="pointer-events-none absolute inset-0 opacity-70"
              style={{
                background:
                  "radial-gradient(600px 240px at 50% 0%, rgb(79 70 229 / 0.55), transparent 70%)",
              }}
            />
            <div className="relative">
              <img
                src="./images/icon-small.png"
                alt=""
                className="mx-auto h-16 w-16 rounded-2xl shadow-xl shadow-black/30"
              />
              <h2 className="display mt-7 text-[30px] font-semibold text-white sm:text-[40px]">
                下载 RepoOtter
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-[15px] leading-7 text-white/65">
                一个 27 MB 的应用文件，拖进「应用程序」就能用。不需要装运行时、不需要账号、不需要联网。
              </p>

              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href="./repo-otter-0.1.0-beta-arm64.dmg"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-[15px] font-medium text-ink transition hover:bg-white/90 sm:w-auto"
                >
                  <Download size={16} />
                  下载 macOS (Apple Silicon)
                </a>
                <span className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3 text-[14px] text-white/70 sm:w-auto">
                  <Apple size={15} />
                  v0.1.0 beta · 9.6 MB
                </span>
              </div>

              <p className="mt-6 text-[12px] text-white/40">
                MIT 协议开源 · 技术栈识别完全离线 · 也有 Windows 与 Linux 版本
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
