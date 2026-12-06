import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// PUBLIC_BASE_PATH is "/" on main and "/_preview/<branch>/" on wa/** preview builds.
// Every internal link in src/ goes through withBase() in src/lib/url.ts, which reads
// import.meta.env.BASE_URL, so nothing hard-codes a leading slash.
const base = process.env.PUBLIC_BASE_PATH || "/";
const site = process.env.PUBLIC_SITE_URL || "https://amiteshray.com";
const isPreview = base !== "/";

export default defineConfig({
  site,
  base,
  // "directory" makes /blog, /contact and /write resolve through Apache DirectoryIndex.
  build: {
    format: "directory",
    inlineStylesheets: "auto"
  },
  trailingSlash: "ignore",
  integrations: [
    sitemap({
      // Private areas never enter the sitemap.
      filter: (page) => !/\/(admin|write|library)(\/|$)/.test(page)
    })
  ],
  image: {
    domains: ["substackcdn.com", "substack-post-media.s3.amazonaws.com"]
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport"
  },
  vite: {
    build: {
      // Preview branches are throwaway; skip the extra minify pass to keep CI quick.
      minify: isPreview ? "esbuild" : "esbuild"
    }
  }
});
