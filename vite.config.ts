import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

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
  plugins: [react(), tailwindcss()],
  // The site is served from the root of its domain, and the pages have
  // paths of their own (/releases, /privacy), so the assets are named absolutely.
  base: "/",
  server: {
    proxy: staticProxy,
  },
  preview: {
    proxy: staticProxy,
  },
});
