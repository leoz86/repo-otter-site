import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const versionsProxy = {
  "/_versions.json": {
    target: "https://static.repootter.dev",
    changeOrigin: true,
    rewrite: () => "/versions.json",
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // The site is served from the root of its domain, and the pages have
  // paths of their own (/releases), so the assets are named absolutely.
  base: "/",
  server: {
    proxy: versionsProxy,
  },
  preview: {
    proxy: versionsProxy,
  },
});
