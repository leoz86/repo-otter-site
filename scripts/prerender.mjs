import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const distDir = path.join(rootDir, "dist");
const ssrEntryPath = path.join(rootDir, "dist-ssr", "entry-server.js");

const ROUTES = [
  { url: "/", file: "index.html" },
  { url: "/en", file: "en.html" },
  { url: "/clean-dev-cache", file: "clean-dev-cache.html" },
  { url: "/en/clean-dev-cache", file: "en/clean-dev-cache.html" },
  { url: "/disk-space-analyzer", file: "disk-space-analyzer.html" },
  { url: "/en/disk-space-analyzer", file: "en/disk-space-analyzer.html" },
  { url: "/vs/npkill-wiztree", file: "vs/npkill-wiztree.html" },
  { url: "/en/vs/npkill-wiztree", file: "en/vs/npkill-wiztree.html" },
  { url: "/releases", file: "releases.html" },
  { url: "/en/releases", file: "en/releases.html" },
  { url: "/privacy", file: "privacy.html" },
  { url: "/en/privacy", file: "en/privacy.html" },
];

const { render } = await import(pathToFileURL(ssrEntryPath).href);

for (const { url, file } of ROUTES) {
  const fullPath = path.join(distDir, file);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing built HTML file: ${file}`);
  }
  const html = fs.readFileSync(fullPath, "utf8");
  const appHtml = render(url);
  if (!appHtml || !appHtml.includes("<h1")) {
    throw new Error(`Prerendered HTML for ${url} is missing expected content`);
  }
  const updated = html.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
  if (updated === html) {
    throw new Error(`Could not find root mount point in ${file}`);
  }
  fs.writeFileSync(fullPath, updated, "utf8");
  console.log(`prerendered ${url} -> dist/${file} (${(updated.length / 1024).toFixed(1)} KB)`);
}

fs.rmSync(path.join(rootDir, "dist-ssr"), { recursive: true, force: true });
