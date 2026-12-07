import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const ORIGIN = "https://www.repootter.dev";
const VERSION = "0.2.4-beta";

interface StaticRouteSpec {
  /** Output file path relative to dist/ (e.g. "en.html" serves /en with HTTP 200 on Cloudflare Assets). */
  file: string;
  lang: "zh-CN" | "en";
  ogLocale: "zh_CN" | "en_US";
  ogLocaleAlt: "en_US" | "zh_CN";
  title: string;
  description: string;
  canonical: string;
  zhUrl: string;
  enUrl: string;
  jsonLd: string;
}

function breadcrumbJsonLd(homeUrl: string, homeName: string, pageUrl: string, pageName: string, description: string, lang: string): string {
  return JSON.stringify(
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "WebPage",
          "@id": `${pageUrl}#webpage`,
          url: pageUrl,
          name: pageName,
          description,
          inLanguage: lang,
          isPartOf: { "@id": `${ORIGIN}/#website` },
        },
        {
          "@type": "BreadcrumbList",
          "@id": `${pageUrl}#breadcrumb`,
          itemListElement: [
            { "@type": "ListItem", position: 1, name: homeName, item: homeUrl },
            { "@type": "ListItem", position: 2, name: pageName, item: pageUrl },
          ],
        },
        {
          "@type": "SoftwareApplication",
          "@id": `${ORIGIN}/#software`,
          name: "RepoOtter",
          applicationCategory: "DeveloperApplication",
          operatingSystem: "macOS, Windows, Linux",
          softwareVersion: VERSION,
          url: homeUrl,
          downloadUrl: `${homeUrl}#download`,
          license: "https://www.gnu.org/licenses/gpl-3.0.html",
          isAccessibleForFree: true,
          offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        },
      ],
    },
    null,
    2,
  );
}

const EN_HOME_JSON_LD = JSON.stringify(
  {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${ORIGIN}/en#website`,
        url: `${ORIGIN}/en`,
        name: "RepoOtter",
        alternateName: ["RepoOtter", "獭库"],
        description:
          "Open-source, 100% offline developer disk space analyzer and cleaner for Git repos, node_modules, Xcode DerivedData, and dev caches.",
        inLanguage: ["en-US", "zh-CN"],
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${ORIGIN}/en#software`,
        name: "RepoOtter",
        alternateName: ["獭库"],
        applicationCategory: "DeveloperApplication",
        operatingSystem: "macOS, Windows, Linux",
        softwareVersion: VERSION,
        url: `${ORIGIN}/en`,
        downloadUrl: `${ORIGIN}/en#download`,
        image: `${ORIGIN}/images/og-cover.png`,
        screenshot: `${ORIGIN}/images/app-space-root-v5.webp`,
        license: "https://www.gnu.org/licenses/gpl-3.0.html",
        isAccessibleForFree: true,
        sameAs: ["https://github.com/leoz86/repo-otter"],
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        featureList: [
          "Millisecond offline scanning for local Git repositories and multi-language project manifests",
          "Safe reversible Trash cleanup for regeneratable dependencies and build outputs (node_modules, target, .venv, Pods, .gradle)",
          "Global developer cache audit (Xcode DerivedData, npm, pnpm, Go, Gradle, Homebrew) with 1-click official CLI prune commands",
          "Interactive Treemap disk space analyzer and local AI model weight radar (.gguf, .safetensors)",
          "Duplicate Git clone finder with Git Worktree recognition, dependency reverse lookup (dep:), and read-only health checks",
          "Cmd/Ctrl + K global Command Palette and IDE/terminal launcher",
          "JSON config backup, Markdown/CSV inventory export, and batch git clone migration scripts",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": `${ORIGIN}/en#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: "How can I safely clean old node_modules, Rust target, or Python .venv without deleting source code?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "RepoOtter uses a dedicated cleanup whitelist separate from display categories (excluding ambiguous folders like packages/build/bin/out/env), verifies matching project manifests and read-only git-tracked files, requires explicit confirmation, and moves folders only to the OS Trash so cleanup is always reversible.",
            },
          },
          {
            "@type": "Question",
            name: "Which system developer caches (Xcode DerivedData, Gradle, npm, Go, Homebrew) can RepoOtter audit and clean?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "RepoOtter audits Xcode DerivedData, npm, pnpm, yarn, bun, Go modcache, Gradle, Maven, Cargo, pip, uv, NuGet, Composer, CocoaPods, and Homebrew caches with 1-click official CLI prune commands, plus direct reversible Trash support for ephemeral caches like Xcode DerivedData.",
            },
          },
          {
            "@type": "Question",
            name: "How does RepoOtter find duplicate Git clones, and will Git Worktrees be falsely flagged?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "RepoOtter normalizes SSH and HTTPS Git remotes to group duplicate clones across folders and highlights the most recently active copy to keep. Linked Git Worktrees are detected via commondir, clearly badged, and automatically excluded from duplicate clone warnings.",
            },
          },
          {
            "@type": "Question",
            name: "How is RepoOtter different from npkill, WizTree, or DaisyDisk?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "npkill focuses on CLI node_modules deletion, while WizTree (Windows-only) and DaisyDisk (macOS-only) are generic disk browsers without code semantics. RepoOtter works across macOS, Windows, and Linux with polyglot project Treemaps, Git-tracked safety guards, global dev cache commands, AI weight detection, and a Cmd+K launcher—free and GPL-3.0 open-source.",
            },
          },
          {
            "@type": "Question",
            name: "When does RepoOtter connect to the internet? Does it upload my code or paths?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "All core scanning, Treemap analysis, dependency lookup, and cleanup run 100% offline with zero telemetry or accounts. Outbound read-only requests occur only for user-triggered updates or public vulnerability lookups—never uploading source code, local paths, or .env files.",
            },
          },
          {
            "@type": "Question",
            name: "How do I verify my download with MD5?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Run md5 <file> on macOS, md5sum <file> on Linux, or certutil -hashfile <file> MD5 on Windows and verify it matches the 32-character MD5 shown on the download card.",
            },
          },
        ],
      },
    ],
  },
  null,
  2,
);

const STATIC_ROUTES: StaticRouteSpec[] = [
  {
    file: "en.html",
    lang: "en",
    ogLocale: "en_US",
    ogLocaleAlt: "zh_CN",
    title: "RepoOtter - Developer Disk Space Analyzer & Cleaner for Git Repos, node_modules & Dev Caches",
    description:
      "RepoOtter is an open-source (GPL-3.0), 100% offline developer disk space analyzer & cleaner for macOS, Windows, and Linux. Clean node_modules, target, .venv, and Xcode DerivedData safely to Trash, audit npm/Go/Gradle caches, visualize space with Treemaps, and find duplicate Git repos & AI model weights.",
    canonical: `${ORIGIN}/en`,
    zhUrl: `${ORIGIN}/`,
    enUrl: `${ORIGIN}/en`,
    jsonLd: EN_HOME_JSON_LD,
  },
  {
    file: "clean-dev-cache.html",
    lang: "zh-CN",
    ogLocale: "zh_CN",
    ogLocaleAlt: "en_US",
    title: "安全清理 node_modules、Xcode DerivedData 与开发缓存指南 · RepoOtter (獭库)",
    description:
      "面向开发者的安全清理指南：使用清单佐证与 Git 跟踪文件拦截，可逆移入废纸篓清理旧项目 node_modules、Rust target、Python .venv、Pods，并一键复制 npm、pnpm、Go、Gradle、Homebrew 与 Xcode DerivedData 官方清理命令。",
    canonical: `${ORIGIN}/clean-dev-cache`,
    zhUrl: `${ORIGIN}/clean-dev-cache`,
    enUrl: `${ORIGIN}/en/clean-dev-cache`,
    jsonLd: breadcrumbJsonLd(
      `${ORIGIN}/`,
      "RepoOtter (獭库)",
      `${ORIGIN}/clean-dev-cache`,
      "安全清理 node_modules、Xcode DerivedData 与开发缓存指南",
      "面向开发者的 node_modules、target、.venv、Xcode DerivedData、Gradle/npm/Go 缓存安全清理指南与工具。",
      "zh-CN",
    ),
  },
  {
    file: "en/clean-dev-cache.html",
    lang: "en",
    ogLocale: "en_US",
    ogLocaleAlt: "zh_CN",
    title: "Clean node_modules, Xcode DerivedData & Dev Caches Safely · RepoOtter",
    description:
      "Safely reclaim tens of gigabytes from idle node_modules, Rust target/, Python .venv, Pods, and global npm, pnpm, Go, Gradle, Homebrew, and Xcode DerivedData caches with manifest & git-tracked safety checks.",
    canonical: `${ORIGIN}/en/clean-dev-cache`,
    zhUrl: `${ORIGIN}/clean-dev-cache`,
    enUrl: `${ORIGIN}/en/clean-dev-cache`,
    jsonLd: breadcrumbJsonLd(
      `${ORIGIN}/en`,
      "RepoOtter",
      `${ORIGIN}/en/clean-dev-cache`,
      "Clean node_modules, Xcode DerivedData & Dev Caches Safely",
      "Safely clean node_modules, Rust target, Python .venv, Xcode DerivedData, Gradle, npm, and Go caches.",
      "en-US",
    ),
  },
  {
    file: "disk-space-analyzer.html",
    lang: "zh-CN",
    ogLocale: "zh_CN",
    ogLocaleAlt: "en_US",
    title: "开发者 Treemap 磁盘空间分析与重复 Git 仓库排查 · RepoOtter (獭库)",
    description:
      "专为开发者设计的交互式 Treemap 磁盘空间分析工具：按源码、依赖、构建产物、.git、IDE 缓存与 AI 模型权重 (.gguf / .safetensors) 六维拆解空间，找出重复克隆的 Git 仓库并智能排除 Git Worktree。",
    canonical: `${ORIGIN}/disk-space-analyzer`,
    zhUrl: `${ORIGIN}/disk-space-analyzer`,
    enUrl: `${ORIGIN}/en/disk-space-analyzer`,
    jsonLd: breadcrumbJsonLd(
      `${ORIGIN}/`,
      "RepoOtter (獭库)",
      `${ORIGIN}/disk-space-analyzer`,
      "开发者 Treemap 磁盘空间分析与重复 Git 仓库排查",
      "按源码、依赖、构建产物、.git 与 AI 模型权重六维透视磁盘占用的 Treemap 空间分析工具。",
      "zh-CN",
    ),
  },
  {
    file: "en/disk-space-analyzer.html",
    lang: "en",
    ogLocale: "en_US",
    ogLocaleAlt: "zh_CN",
    title: "Developer Disk Space Analyzer (Treemap) & Duplicate Git Repo Finder · RepoOtter",
    description:
      "Interactive Treemap disk space analyzer built for developers: separate source code, dependencies, build outputs, .git history, IDE caches, and local AI model weights (.gguf/.safetensors), plus duplicate Git repo detection with Worktree support.",
    canonical: `${ORIGIN}/en/disk-space-analyzer`,
    zhUrl: `${ORIGIN}/disk-space-analyzer`,
    enUrl: `${ORIGIN}/en/disk-space-analyzer`,
    jsonLd: breadcrumbJsonLd(
      `${ORIGIN}/en`,
      "RepoOtter",
      `${ORIGIN}/en/disk-space-analyzer`,
      "Developer Disk Space Analyzer (Treemap) & Duplicate Git Repo Finder",
      "Interactive Treemap disk space analyzer built for developers to inspect source, dependencies, builds, AI weights, and duplicate Git clones.",
      "en-US",
    ),
  },
  {
    file: "vs/npkill-wiztree.html",
    lang: "zh-CN",
    ogLocale: "zh_CN",
    ogLocaleAlt: "en_US",
    title: "RepoOtter vs npkill、WizTree 与 DaisyDisk：开发者磁盘清理工具对比",
    description:
      "客观对比 RepoOtter 与 npkill、WizTree、DaisyDisk 在跨平台、多语言依赖清理、安全废纸篓+Git 护栏、系统开发缓存、Treemap 工程分析与重复仓库识别上的核心差异，帮开发者选对工具。",
    canonical: `${ORIGIN}/vs/npkill-wiztree`,
    zhUrl: `${ORIGIN}/vs/npkill-wiztree`,
    enUrl: `${ORIGIN}/en/vs/npkill-wiztree`,
    jsonLd: breadcrumbJsonLd(
      `${ORIGIN}/`,
      "RepoOtter (獭库)",
      `${ORIGIN}/vs/npkill-wiztree`,
      "RepoOtter vs npkill、WizTree 与 DaisyDisk 对比",
      "RepoOtter 与 npkill、WizTree、DaisyDisk 的开发者磁盘分析与清理能力对比。",
      "zh-CN",
    ),
  },
  {
    file: "en/vs/npkill-wiztree.html",
    lang: "en",
    ogLocale: "en_US",
    ogLocaleAlt: "zh_CN",
    title: "RepoOtter vs npkill, WizTree & DaisyDisk: Developer Disk Cleaner Comparison",
    description:
      "Compare RepoOtter vs npkill, WizTree, and DaisyDisk across macOS/Windows/Linux support, multi-language dev cleanup, Git-tracked safety guards, global dev caches, Treemap analysis, and duplicate Git repo detection.",
    canonical: `${ORIGIN}/en/vs/npkill-wiztree`,
    zhUrl: `${ORIGIN}/vs/npkill-wiztree`,
    enUrl: `${ORIGIN}/en/vs/npkill-wiztree`,
    jsonLd: breadcrumbJsonLd(
      `${ORIGIN}/en`,
      "RepoOtter",
      `${ORIGIN}/en/vs/npkill-wiztree`,
      "RepoOtter vs npkill, WizTree & DaisyDisk",
      "Feature-by-feature comparison of RepoOtter, npkill, WizTree, and DaisyDisk for developers.",
      "en-US",
    ),
  },
  {
    file: "releases.html",
    lang: "zh-CN",
    ogLocale: "zh_CN",
    ogLocaleAlt: "en_US",
    title: "版本记录 · 獭库 RepoOtter",
    description:
      "查看獭库 RepoOtter 各版本完整更新日志、功能演进与历史发布记录，支持 macOS、Windows 与 Linux 多架构下载。",
    canonical: `${ORIGIN}/releases`,
    zhUrl: `${ORIGIN}/releases`,
    enUrl: `${ORIGIN}/en/releases`,
    jsonLd: breadcrumbJsonLd(
      `${ORIGIN}/`,
      "RepoOtter (獭库)",
      `${ORIGIN}/releases`,
      "版本记录",
      "查看獭库 RepoOtter 各版本完整更新日志与全平台安装包下载。",
      "zh-CN",
    ),
  },
  {
    file: "en/releases.html",
    lang: "en",
    ogLocale: "en_US",
    ogLocaleAlt: "zh_CN",
    title: "Releases · RepoOtter",
    description:
      "Browse full RepoOtter release notes, version history, and changelog across macOS, Windows, and Linux builds.",
    canonical: `${ORIGIN}/en/releases`,
    zhUrl: `${ORIGIN}/releases`,
    enUrl: `${ORIGIN}/en/releases`,
    jsonLd: breadcrumbJsonLd(
      `${ORIGIN}/en`,
      "RepoOtter",
      `${ORIGIN}/en/releases`,
      "Releases",
      "Browse full RepoOtter release notes, version history, and multi-platform installers.",
      "en-US",
    ),
  },
  {
    file: "privacy.html",
    lang: "zh-CN",
    ogLocale: "zh_CN",
    ogLocaleAlt: "en_US",
    title: "隐私与联网说明 · 獭库 RepoOtter",
    description:
      "獭库 RepoOtter 隐私与联网使用说明：桌面端 100% 本地扫描、严格只读 Git 解析、零账号零遥测，清晰披露每一项可选联网行为。",
    canonical: `${ORIGIN}/privacy`,
    zhUrl: `${ORIGIN}/privacy`,
    enUrl: `${ORIGIN}/en/privacy`,
    jsonLd: breadcrumbJsonLd(
      `${ORIGIN}/`,
      "RepoOtter (獭库)",
      `${ORIGIN}/privacy`,
      "隐私与联网说明",
      "桌面端 100% 本地扫描、严格只读 Git 解析、零账号零遥测，源码与路径永不上传。",
      "zh-CN",
    ),
  },
  {
    file: "en/privacy.html",
    lang: "en",
    ogLocale: "en_US",
    ogLocaleAlt: "zh_CN",
    title: "Privacy & Network Usage · RepoOtter",
    description:
      "RepoOtter Privacy & Network Usage Policy: 100% local scanning, strictly read-only Git inspection, zero accounts, zero desktop telemetry, and transparent network disclosures.",
    canonical: `${ORIGIN}/en/privacy`,
    zhUrl: `${ORIGIN}/privacy`,
    enUrl: `${ORIGIN}/en/privacy`,
    jsonLd: breadcrumbJsonLd(
      `${ORIGIN}/en`,
      "RepoOtter",
      `${ORIGIN}/en/privacy`,
      "Privacy & Network Usage Policy",
      "100% local scanning, strictly read-only Git inspection, zero accounts, zero desktop telemetry.",
      "en-US",
    ),
  },
];

function escapeAttr(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function seoStaticRoutesPlugin(): Plugin {
  return {
    name: "seo-static-routes",
    enforce: "post",
    generateBundle(_options, bundle) {
      const entry = bundle["index.html"];
      if (!entry || entry.type !== "asset") return;
      const baseHtml = typeof entry.source === "string" ? entry.source : "";
      if (!baseHtml) return;

      for (const route of STATIC_ROUTES) {
        let html = baseHtml;
        html = html.replace(/<html lang="[^"]*"/, `<html lang="${route.lang}"`);
        html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`);
        html = html.replace(
          /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
          `<meta name="description" content="${escapeAttr(route.description)}" />`,
        );
        html = html.replace(
          /<link rel="canonical" href="[^"]*" \/>/,
          `<link rel="canonical" href="${route.canonical}" />`,
        );
        html = html.replace(
          /<link rel="alternate" hreflang="zh-CN" href="[^"]*" \/>/,
          `<link rel="alternate" hreflang="zh-CN" href="${route.zhUrl}" />`,
        );
        html = html.replace(
          /<link rel="alternate" hreflang="en" href="[^"]*" \/>/,
          `<link rel="alternate" hreflang="en" href="${route.enUrl}" />`,
        );
        html = html.replace(
          /<link rel="alternate" hreflang="x-default" href="[^"]*" \/>/,
          `<link rel="alternate" hreflang="x-default" href="${route.zhUrl}" />`,
        );
        html = html.replace(
          /<meta property="og:url" content="[^"]*" \/>/,
          `<meta property="og:url" content="${route.canonical}" />`,
        );
        html = html.replace(
          /<meta property="og:locale" content="[^"]*" \/>/,
          `<meta property="og:locale" content="${route.ogLocale}" />`,
        );
        html = html.replace(
          /<meta property="og:locale:alternate" content="[^"]*" \/>/,
          `<meta property="og:locale:alternate" content="${route.ogLocaleAlt}" />`,
        );
        html = html.replace(
          /<meta property="og:title" content="[^"]*" \/>/,
          `<meta property="og:title" content="${escapeAttr(route.title)}" />`,
        );
        html = html.replace(
          /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
          `<meta property="og:description" content="${escapeAttr(route.description)}" />`,
        );
        html = html.replace(
          /<meta name="twitter:title" content="[^"]*" \/>/,
          `<meta name="twitter:title" content="${escapeAttr(route.title)}" />`,
        );
        html = html.replace(
          /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
          `<meta name="twitter:description" content="${escapeAttr(route.description)}" />`,
        );
        html = html.replace(
          /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
          `<script type="application/ld+json">\n${route.jsonLd}\n    </script>`,
        );

        this.emitFile({
          type: "asset",
          fileName: route.file,
          source: html,
        });
      }
    },
  };
}

const staticProxy = {
  "/_versions.json": {
    target: "https://static.repootter.dev",
    changeOrigin: true,
    rewrite: () => "/versions.json",
  },
  "/_release.json": {
    target: "https://static.repootter.dev",
    changeOrigin: true,
    rewrite: () => "/release.json",
  },
  "/_MD5SUMS": {
    target: "https://static.repootter.dev",
    changeOrigin: true,
    rewrite: () => "/MD5SUMS",
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), seoStaticRoutesPlugin()],
  base: "/",
  server: {
    proxy: staticProxy,
  },
  preview: {
    proxy: staticProxy,
  },
});
