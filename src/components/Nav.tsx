import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";

const LINKS = [
  { href: "#features", label: "功能" },
  { href: "#interface", label: "界面" },
  { href: "#space", label: "空间分析" },
  { href: "#reclaim", label: "可回收空间" },
  { href: "#cleanup", label: "系统清理" },
  { href: "#rules", label: "标签规则" },
  { href: "#editors", label: "打开方式" },
  { href: "#privacy", label: "离线" },
  { href: "#faq", label: "常见问题" },
];

export function Nav() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  // The bar turns solid once the page is scrolled a little.
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition ${
        solid ? "border-b border-line bg-canvas/85 backdrop-blur-xl" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-5">
        <a href="#top" className="flex items-center gap-2.5">
          <img src="./images/icon-small.png" alt="" className="h-8 w-8 rounded-[9px]" />
          <span className="text-[15px] font-semibold tracking-tight">RepoOtter</span>
        </a>

        <nav className="ml-auto hidden items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[13px] text-muted transition hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#download"
          className="ml-auto hidden items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-[13px] font-medium text-white transition hover:bg-accent md:ml-0 md:flex"
        >
          <Download size={13} />
          下载
        </a>

        <button
          onClick={() => setOpen((value) => !value)}
          aria-label="菜单"
          className="ml-auto rounded-lg border border-line p-1.5 text-muted md:hidden"
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-line bg-canvas/95 px-5 py-3 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1">
            {LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-2 text-[14px] text-muted transition hover:bg-elevated hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#download"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-md bg-ink px-3 py-2 text-center text-[14px] font-medium text-white"
            >
              下载 macOS 版
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
