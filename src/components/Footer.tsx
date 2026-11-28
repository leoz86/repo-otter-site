const OPEN_SOURCE = [
  { name: "mygo", what: "桌面框架" },
  { name: "go-git", what: "读本地 git 历史" },
  { name: "go-enry", what: "离线识别语言" },
  { name: "React · Vite", what: "界面" },
  { name: "d3-hierarchy", what: "空间 treemap" },
  { name: "Material Icon Theme", what: "文件与文件夹图标" },
  { name: "simple-icons", what: "编辑器图标" },
  { name: "marked · DOMPurify", what: "渲染 README" },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-panel">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <img src="./images/icon-small.png" alt="" className="h-8 w-8 rounded-[9px]" />
              <span className="text-[15px] font-semibold tracking-tight">RepoOtter</span>
            </div>
            <p className="mt-4 max-w-sm text-[13px] leading-6 text-muted">
              扫描本机目录里的项目：名称、占用空间、技术栈、README、目录结构与提交记录。
              完全离线，不上传任何数据。
            </p>
            <p className="mt-6 text-[12px] text-faint">
              以 MIT 协议发布 · © 2026 RepoOtter
            </p>
          </div>

          <div>
            <h3 className="text-[12px] font-semibold tracking-wider text-faint uppercase">
              用到的开源项目
            </h3>
            <ul className="mt-4 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {OPEN_SOURCE.map((item) => (
                <li key={item.name} className="text-[13px]">
                  <span className="text-ink">{item.name}</span>
                  <span className="text-faint"> · {item.what}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[12px] leading-6 text-faint">
              每个库的许可与用途，都写在应用的「关于」页里。
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
