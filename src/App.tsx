import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Showcase } from "./components/Showcase";
import { Privacy } from "./components/Privacy";
import { DownloadSection } from "./components/Download";
import { Faq } from "./components/Faq";
import { Footer } from "./components/Footer";
import { EditorLogos } from "./components/EditorLogos";

export default function App() {
  return (
    <div className="min-h-screen bg-canvas">
      <Nav />

      <main>
        <Hero />

        <Features />

        <Showcase
          id="interface"
          eyebrow="界面"
          title={
            <>
              三栏布局，
              <br />
              左边是导航，右边是详情
            </>
          }
          text="像邮件客户端一样：左边收件箱式的导航，中间一列项目，右边常驻详情。选中即展开，不用来回跳。"
          points={[
            {
              title: "左边收窄，中间定宽",
              text: "导航 196px 可以收成一条图标栏；项目列固定 440px，详情铺满剩下的宽度。",
            },
            {
              title: "卡片与列表两种看法",
              text: "卡片模式每行一张，看整体；列表模式看细节更密。序号用带底色的徽标，一眼数得清。",
            },
            {
              title: "标签有自己的图标",
              text: "标签不再只是几个色点：新建时挑图标、选颜色，图标跟着项目出现在卡片和详情里。",
            },
          ]}
          image="./images/app-list-v4.webp"
          alt="RepoOtter 的三栏界面：左侧导航、中间项目卡片、右侧项目详情"
        />

        <Showcase
          id="space"
          eyebrow="空间分析"
          title={
            <>
              谁占地方，
              <br />
              一张图就看明白
            </>
          }
          text="跟着导航里选中的目录走：没选目录时统计全部，选了哪个目录就只看那一个，和项目列表一个口径。"
          points={[
            {
              title: "体积拆成六类",
              text: "源码、依赖包、构建产物、版本库、IDE 配置、缓存与杂项分开算，一眼看出能清哪里。",
            },
            {
              title: "只列前 15 名",
              text: "排行逐条列出最大的 15 个，其余合成一句汇总；treemap 也只画前 15 个，不会让合并出来的「其他」冒充第一名。",
            },
            {
              title: "三种口径",
              text: "按目录、按分类、按语言三种看法随时切换，图例也跟着一起本地化。",
            },
          ]}
          image="./images/app-space-root-v4.webp"
          alt="RepoOtter 的空间分析：treemap 与占用排行并排"
          flip
        />

        <Showcase
          id="reclaim"
          eyebrow="可回收空间"
          title={
            <>
              看完之后，
              <br />
              还能清出多少
            </>
          }
          text="空间分析页的第二个页签，讲的是这个范围里能腾出多少空间。分析在后台跑，有进度，随时能停。"
          points={[
            {
              title: "重复的项目",
              text: "同一个仓库在几个地方各存了一份，按仓库地址归并（ssh 与 https 都认），留最近动过的那份。",
            },
            {
              title: "久未动过的项目",
              text: "超过半年没有提交的项目会被点出来；没有远程仓库的额外标一个「仅本机」，提醒你代码只在这一台机器上。",
            },
            {
              title: "最大的文件",
              text: "排在前面的往往是模型权重、录屏和打包产物，占地方的元凶常常就藏在几个文件里。",
            },
          ]}
          image="./images/app-reclaim-v4.webp"
          alt="RepoOtter 的可回收空间：重复项目、久未动过的项目和最大的文件"
        />

        <Showcase
          id="cleanup"
          eyebrow="系统清理"
          title={
            <>
              整台机器上，
              <br />
              还有什么能清
            </>
          }
          text="独立的一个页签，讲的是机器本身：跨目录找重复的仓库，再把那些只进不出的缓存目录列出来。"
          points={[
            {
              title: "跨目录的重复项目",
              text: "同一个仓库在「工作区」和「归档区」各有一份，这里能看到每一份在哪里、留哪一份。",
            },
            {
              title: "系统的缓存目录",
              text: "npm、Go 模块、Gradle、Maven、pip、Xcode 编译缓存…… 都是能随时删、需要时会重新下载的东西。",
            },
            {
              title: "只报告，不动手",
              text: "RepoOtter 不删你的任何文件，只把账算给你看，删不删由你决定。",
            },
          ]}
          image="./images/app-cleanup-v4.webp"
          alt="RepoOtter 的系统清理：跨目录的重复项目与系统缓存"
          flip
        />

        <Showcase
          id="rules"
          eyebrow="自动标签规则"
          title={
            <>
              一类项目，
              <br />
              自动归一类
            </>
          }
          text="标签可以手打，也可以交给规则来打。写好关键词，命中的项目自动戴上标签。"
          points={[
            {
              title: "按仓库归属的用户名",
              text: "github、gitee、gitlab 的用户名结构一样，写一次规则就都认：仓库属于「acme」就算公司项目。",
            },
            {
              title: "多个关键词是「或」",
              text: "写「acme, qiawen」命中任意一个即可，所以个人参与的开源项目不会被误判。",
            },
            {
              title: "改完立刻生效",
              text: "规则随时改，不用重新扫描；手动去掉的标签也不会再被规则贴回来。",
            },
          ]}
          image="./images/app-rules-v4.webp"
          alt="RepoOtter 的自动标签规则：选标签、选匹配位置、写关键词"
        />

        <Showcase
          id="editors"
          eyebrow="打开方式"
          title={
            <>
              看完了，直接
              <br />
              用喜欢的编辑器打开
            </>
          }
          text="不用切窗口再找路径。RepoOtter 会探出本机装了哪些编辑器，一键把当前项目递过去。"
          points={[
            {
              title: "每个编辑器都有自己的图标",
              text: "VS Code、Cursor、Zed、IDEA、WebStorm、PyCharm、GoLand、RubyMine、Android Studio、Xcode、Sublime Text，离线内置品牌图标。",
            },
            {
              title: "装了的排前面",
              text: "先查命令行再查应用目录，没装的置灰标注「未安装」，一眼知道本机有什么。",
            },
            {
              title: "命令行交给编辑器",
              text: "点一下就把项目目录递给编辑器的命令行，剩下的它自己来。",
            },
          ]}
          image="./images/app-openwith-v4.webp"
          alt="RepoOtter 的打开方式下拉菜单"
          extra={<EditorLogos />}
        />

        <Privacy />
        <DownloadSection />
        <Faq />
      </main>

      <Footer />
    </div>
  );
}
