import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig, loadEnv, type Plugin } from "vite";
import countries from "./src/assets/countries.json";

/** Emit sitemap.xml with the home page and one URL per country. */
function sitemap(siteUrl: string): Plugin {
  return {
    name: "sitemap",
    apply: "build",
    generateBundle() {
      const base = siteUrl.replace(/\/$/, "");
      const urls = ["/", ...Object.keys(countries).map((c) => `/${encodeURIComponent(c)}`)];
      const body = urls
        .map((u) => `  <url><loc>${base}${u}</loc><changefreq>weekly</changefreq></url>`)
        .join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".");
  return {
    plugins: [svelte(), sitemap(env.VITE_SITE_URL || "https://gh-most-followed.pages.dev")],
    build: {
      // Keep flags as separate files instead of inlining them into the JS.
      assetsInlineLimit: (file: string) => (file.includes("flag-icons") ? false : undefined),
    },
  };
});
