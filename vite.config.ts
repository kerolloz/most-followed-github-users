import { svelte } from "@sveltejs/vite-plugin-svelte";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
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

/**
 * Emit /.well-known/agent-skills/index.json (Agent Skills Discovery v0.2.0)
 * for every public/.well-known/agent-skills/<name>/SKILL.md, with its digest.
 */
function agentSkillsIndex(siteUrl: string): Plugin {
  const dir = "public/.well-known/agent-skills";
  return {
    name: "agent-skills-index",
    apply: "build",
    generateBundle() {
      const base = siteUrl.replace(/\/$/, "");
      const skills = readdirSync(dir, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => {
          const file = readFileSync(`${dir}/${d.name}/SKILL.md`);
          const description = /^description:\s*(.+)$/m.exec(file.toString())?.[1] ?? "";
          return {
            name: d.name,
            type: "skill-md",
            description,
            url: `${base}/.well-known/agent-skills/${d.name}/SKILL.md`,
            digest: `sha256:${createHash("sha256").update(file).digest("hex")}`,
          };
        });
      this.emitFile({
        type: "asset",
        fileName: ".well-known/agent-skills/index.json",
        source: `${JSON.stringify(
          { $schema: "https://schemas.agentskills.io/discovery/0.2.0/schema.json", skills },
          null,
          2
        )}\n`,
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".");
  const siteUrl = env.VITE_SITE_URL || "https://gh-most-followed.pages.dev";
  return {
    plugins: [svelte(), sitemap(siteUrl), agentSkillsIndex(siteUrl)],
    build: {
      // Keep flags as separate files instead of inlining them into the JS.
      assetsInlineLimit: (file: string) => (file.includes("flag-icons") ? false : undefined),
    },
  };
});
