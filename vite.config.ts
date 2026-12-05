import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const ORIGIN = "https://www.repootter.dev";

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
  noscriptHtml: string;
  englishJsonLd?: boolean;
}

const EN_JSON_LD = `{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "WebSite",
            "@id": "https://www.repootter.dev/en#website",
            "url": "https://www.repootter.dev/en",
            "name": "RepoOtter",
            "alternateName": ["RepoOtter", "獭库"],
            "description": "Scattered local Git repositories, indexed and safely slimmed down. 100% offline, GPL-3.0 open-source desktop app.",
            "inLanguage": ["en-US", "zh-CN"]
          },
          {
            "@type": "SoftwareApplication",
            "@id": "https://www.repootter.dev/en#software",
            "name": "RepoOtter",
            "alternateName": ["獭库"],
            "applicationCategory": "DeveloperApplication",
            "operatingSystem": "macOS, Windows, Linux",
            "softwareVersion": "0.2.2-beta",
            "url": "https://www.repootter.dev/en",
            "downloadUrl": "https://www.repootter.dev/en#download",
            "image": "https://www.repootter.dev/images/og-cover.png",
            "screenshot": "https://www.repootter.dev/images/app-list-v5.webp",
            "license": "https://www.gnu.org/licenses/gpl-3.0.html",
            "isAccessibleForFree": true,
            "sameAs": ["https://github.com/leoz86/repo-otter"],
            "offers": {
              "@type": "Offer",
              "price": "0",
              "priceCurrency": "USD"
            },
            "featureList": [
              "Millisecond offline scanning for local Git repositories and multi-language project manifests",
              "Safe reversible Trash cleanup for regeneratable dependencies and build outputs (node_modules, target, .venv, Pods)",
              "System cache aggregation with 1-click official CLI prune commands",
              "Interactive Treemap disk visualization and local AI model weight radar (.gguf, .safetensors)",
              "Direct dependency reverse lookup (dep:), Git Worktree recognition, and read-only engineering health checks",
              "Cmd/Ctrl + K global Command Palette and IDE/terminal launcher",
              "JSON config backup, Markdown/CSV inventory export, and batch git clone migration scripts"
            ]
          },
          {
            "@type": "FAQPage",
            "@id": "https://www.repootter.dev/en#faq",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "Can RepoOtter accidentally delete source code or mutate Git repos?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Never. Git inspection is strictly read-only via go-git. Cleanup uses a dedicated whitelist (excluding ambiguous names like packages/build/bin), verifies manifests and git-tracked files, requires explicit confirmation, and moves items only to the OS Trash."
                }
              },
              {
                "@type": "Question",
                "name": "When does RepoOtter connect to the internet?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "All core features run 100% offline with zero telemetry. Outbound network calls only occur for user-triggered update checks/downloads and (when enabled) public vulnerability lookups—never uploading code, paths, or .env files."
                }
              },
              {
                "@type": "Question",
                "name": "How do I verify my download with MD5?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Run md5 <file> on macOS, md5sum <file> on Linux, or certutil -hashfile <file> MD5 on Windows and verify it matches the 32-character MD5 shown on the download card."
                }
              },
              {
                "@type": "Question",
                "name": "Will Git Worktrees be falsely flagged as duplicate clones?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "No. RepoOtter detects linked Git worktrees via commondir, badges them clearly in the list, and excludes them from duplicate clone warnings."
                }
              }
            ]
          }
        ]
      }`;

const STATIC_ROUTES: StaticRouteSpec[] = [
  {
    file: "en.html",
    lang: "en",
    ogLocale: "en_US",
    ogLocaleAlt: "zh_CN",
    title: "RepoOtter · Scattered local Git repositories, indexed & safely slimmed down",
    description:
      "RepoOtter is an open-source (GPL-3.0), 100% offline local Git repository manager & disk optimizer for macOS, Windows, and Linux. Safe reversible Trash cleanup, system cache prune commands, dependency reverse lookup, Git Worktree detection, and Cmd+K launcher.",
    canonical: `${ORIGIN}/en`,
    zhUrl: `${ORIGIN}/`,
    enUrl: `${ORIGIN}/en`,
    englishJsonLd: true,
    noscriptHtml: `<main style="max-width:860px;margin:48px auto;padding:0 24px;font-family:sans-serif;line-height:1.7;">
        <h1>RepoOtter · Scattered local Git repositories, indexed &amp; safely slimmed down</h1>
        <p>RepoOtter is a lightweight, native, 100% offline-core, GPL-3.0 open-source desktop manager for local Git repositories and disk space on macOS (Apple Silicon / Intel), Windows (x64 / ARM64), and Linux (x64 / ARM64).</p>
        <h2>Core Capabilities</h2>
        <ul>
          <li>Millisecond offline scanning for Git repos, tech stacks, languages, and AI model weights (strictly read-only Git).</li>
          <li>Green-light reversible Trash cleanup for regeneratable dependencies &amp; build folders (node_modules, target, .next, .venv, Pods, .gradle).</li>
          <li>Yellow-light machine cache aggregation with 1-click official CLI prune commands and linked Git Worktree recognition.</li>
          <li>Cmd/Ctrl + K Command Palette, dependency reverse lookup (dep:), read-only engineering health checks, JSON backups &amp; git clone migration scripts.</li>
        </ul>
        <p><a href="https://www.repootter.dev/en/releases">Releases</a> · <a href="https://www.repootter.dev/en/privacy">Privacy &amp; Network Policy</a> · <a href="https://www.repootter.dev/">简体中文</a> · <a href="https://github.com/leoz86/repo-otter">GitHub</a></p>
      </main>`,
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
    noscriptHtml: `<main style="max-width:860px;margin:48px auto;padding:0 24px;font-family:sans-serif;line-height:1.7;">
        <h1>版本记录 · 獭库 RepoOtter</h1>
        <p>查看獭库 RepoOtter 各版本完整更新日志与全平台安装包下载。</p>
        <p><a href="https://www.repootter.dev/">返回首页</a> · <a href="https://www.repootter.dev/en/releases">English Releases</a> · <a href="https://github.com/leoz86/repo-otter/releases">GitHub Releases</a></p>
      </main>`,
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
    englishJsonLd: true,
    noscriptHtml: `<main style="max-width:860px;margin:48px auto;padding:0 24px;font-family:sans-serif;line-height:1.7;">
        <h1>Releases · RepoOtter</h1>
        <p>Browse full RepoOtter release notes, version history, and multi-platform installers.</p>
        <p><a href="https://www.repootter.dev/en">Back to Home</a> · <a href="https://www.repootter.dev/releases">中文版本记录</a> · <a href="https://github.com/leoz86/repo-otter/releases">GitHub Releases</a></p>
      </main>`,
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
    noscriptHtml: `<main style="max-width:860px;margin:48px auto;padding:0 24px;font-family:sans-serif;line-height:1.7;">
        <h1>隐私与联网使用说明 · 獭库 RepoOtter</h1>
        <p>桌面端 100% 本地扫描、严格只读 Git 解析、零账号零遥测，源码与路径永不上传。</p>
        <p><a href="https://www.repootter.dev/">返回首页</a> · <a href="https://www.repootter.dev/en/privacy">English Privacy Policy</a></p>
      </main>`,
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
    englishJsonLd: true,
    noscriptHtml: `<main style="max-width:860px;margin:48px auto;padding:0 24px;font-family:sans-serif;line-height:1.7;">
        <h1>Privacy &amp; Network Usage Policy · RepoOtter</h1>
        <p>100% local scanning, strictly read-only Git inspection, zero accounts, zero desktop telemetry, and full source transparency under GPL-3.0.</p>
        <p><a href="https://www.repootter.dev/en">Back to Home</a> · <a href="https://www.repootter.dev/privacy">简体中文隐私说明</a></p>
      </main>`,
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
        if (route.englishJsonLd) {
          html = html.replace(
            /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
            `<script type="application/ld+json">\n      ${EN_JSON_LD}\n    </script>`,
          );
        }
        html = html.replace(
          /<noscript>[\s\S]*?<\/noscript>/,
          `<noscript>\n      ${route.noscriptHtml}\n    </noscript>`,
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
  // The site is served from the root of its domain, and the pages have
  // paths of their own (/releases, /privacy, /en, /en/releases, /en/privacy),
  // so the assets are named absolutely.
  base: "/",
  server: {
    proxy: staticProxy,
  },
  preview: {
    proxy: staticProxy,
  },
});
