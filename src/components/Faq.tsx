import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { Reveal } from "./Reveal";

const ITEMS = [
  {
    q: "它会修改我的项目吗？",
    a: "不会。全程只读：不改文件、不提交、不拉取、不切分支。git 历史只是读出来给你看，删掉整个目录它也只会从自己的清单里移除。",
  },
  {
    q: "一定要联网吗？",
    a: "不需要。技术栈识别、图标、README 渲染全部在本机完成，首次启动后断网也能用整个应用。",
  },
  {
    q: "支持哪些系统？",
    a: "目前是 macOS Apple Silicon 版本。Windows 与 Linux 版本正在规划中。",
  },
  {
    q: "团队怎么用？有授权吗？",
    a: "现在按 MIT 协议免费提供，个人和团队都能用。批量部署与团队授权功能正在开发，先不做购买。",
  },
  {
    q: "技术栈识别准吗？",
    a: "以清单文件为准（package.json、go.mod、pom.xml…），再用 go-enry 判断语言；识别不确定的扩展名会取候选集消歧。项目里的模型文件（.gguf、.safetensors 等）会另外标出来。",
  },
  {
    q: "它会删我的文件吗？",
    a: "不会。可回收空间和系统清理只做统计：把重复的项目、久未动的项目和缓存目录算清楚，删不删、怎么删都由你决定。",
  },
  {
    q: "标签是写死的吗？",
    a: "不是。标签由你自己定，名字、图标、颜色都能挑；还能写规则，按仓库归属的用户名（github、gitee、gitlab 都一样）自动给项目贴标签。",
  },
  {
    q: "会拖慢电脑吗？",
    a: "扫描在后台异步进行，界面不卡，还有进度和取消按钮。列表用虚拟滚动，几千个项目照样顺畅。",
  },
];

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <Reveal>
          <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
            常见问题
          </span>
          <h2 className="display mt-3 text-[30px] font-semibold sm:text-[38px]">
            问得最多的几个
          </h2>
        </Reveal>

        <Reveal delay={80}>
          <div className="mt-10 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-panel">
            {ITEMS.map((item, index) => {
              const shown = open === index;
              return (
                <div key={item.q}>
                  <button
                    onClick={() => setOpen(shown ? null : index)}
                    aria-expanded={shown}
                    className="flex w-full items-center gap-4 px-5 py-4 text-left transition hover:bg-canvas"
                  >
                    <span className="flex-1 text-[15px] font-medium">{item.q}</span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-faint transition ${shown ? "rotate-180" : ""}`}
                    />
                  </button>
                  {shown && (
                    <p className="px-5 pb-5 text-[13.5px] leading-7 text-muted">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
