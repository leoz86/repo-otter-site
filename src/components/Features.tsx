import {
  Blocks,
  Boxes,
  FileCode2,
  HardDrive,
  FolderTree,
  GitBranch,
  Radar,
  Sparkles,
  Tags,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "./Reveal";

interface Feature {
  icon: LucideIcon;
  title: string;
  text: string;
}

const FEATURES: Feature[] = [
  {
    icon: Radar,
    title: "指一个目录，它去找项目",
    text: "自动认出每个目录是不是 git 仓库：仓库名、分支、远程地址、最后改动时间都给你。扫描是异步的，带进度条，随时可以取消。",
  },
  {
    icon: Boxes,
    title: "体积算到每一类",
    text: "源码、依赖包、构建产物、.git、缓存与杂项分开算，treemap 一眼看出谁最占地方，还能逐层往下钻。",
  },
  {
    icon: FileCode2,
    title: "技术栈离线识别",
    text: "读清单文件，再配合 go-enry 判断语言与框架，全程不调用任何线上服务。项目里的模型文件会单独标出来。",
  },
  {
    icon: FolderTree,
    title: "目录结构带图标",
    text: "按目录树展开每一项多大，文件与文件夹图标用 Material Icon Theme，离线内置，不下载字体也不请求图标。",
  },
  {
    icon: GitBranch,
    title: "提交记录读本地仓库",
    text: "左边分支、右边提交，一眼分清「仅本地」和「已推送」，还告诉你领先落后几个提交。全程只读，不动你的仓库。",
  },
  {
    icon: Sparkles,
    title: "能清出多少空间",
    text: "可回收空间跟着你选的目录走：重复的项目、很久没提交的项目、最大的文件，一页看完。",
  },
  {
    icon: HardDrive,
    title: "整台机器的账",
    text: "系统清理单独一页：跨目录的重复仓库，加上 npm、Go 模块、Gradle 这些只进不出的缓存目录。",
  },
  {
    icon: Tags,
    title: "标签有图标，也会自动贴",
    text: "标签由你自己定义：名字、图标、颜色。还能写规则，按仓库归属的用户名自动给项目贴标签。",
  },
  {
    icon: Blocks,
    title: "换个编辑器打开",
    text: "自动探出本机装了哪些编辑器，一键用 VS Code、Cursor、Zed、IDEA、WebStorm 打开当前项目，每个编辑器都带自己的图标。",
  },
];

export function Features() {
  return (
    <section id="features" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <div className="max-w-2xl">
            <span className="text-[12px] font-semibold tracking-wider text-accent uppercase">
              功能
            </span>
            <h2 className="display mt-3 text-[32px] font-semibold sm:text-[40px]">
              散在磁盘里的项目，收进一张桌子
            </h2>
            <p className="mt-4 text-[15px] leading-7 text-muted">
              不用再翻 Finder 找文件夹，也不用一个个 clone 下来看。RepoOtter
              把「这个目录里有什么、各占多少、是什么技术、谁在维护」一次说清。
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 60}>
              <article className="h-full rounded-2xl border border-line bg-panel p-6 transition hover:border-line-strong hover:shadow-lg hover:shadow-ink/5">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
                  <feature.icon size={19} />
                </span>
                <h3 className="mt-5 text-[16px] font-semibold">{feature.title}</h3>
                <p className="mt-2.5 text-[13.5px] leading-6 text-muted">{feature.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
