// Cloudflare Pages middleware for page routes (see public/_routes.json):
// - advertises agent discovery resources with Link headers (RFC 8288)
// - returns pages as Markdown when the request prefers text/markdown

import countries from "../src/assets/countries.json";

interface Env {
  VITE_API_BASE_URL?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
  next: () => Promise<Response>;
}

interface User {
  login: string;
  name: string;
  bio: string;
  followers: { totalCount: number };
}

const DEFAULT_API = "https://gh-most-followed-api.up.railway.app/";

const LINKS = [
  '</.well-known/api-catalog>; rel="api-catalog"',
  '</openapi.json>; rel="service-desc"; type="application/vnd.oai.openapi+json"',
  '</.well-known/agent-skills/most-followed-github-users/SKILL.md>; rel="service-doc"; type="text/markdown"',
  '</llms.txt>; rel="describedby"; type="text/markdown"',
].join(", ");

const names = Object.keys(countries);

function wantsMarkdown(request: Request) {
  const accept = request.headers.get("Accept") ?? "";
  return /(^|,)\s*text\/markdown/i.test(accept);
}

function label(country: string) {
  if (/^\p{L}{2,3}$/u.test(country)) return country.toUpperCase();
  return country.replace(/(^|\s)\p{L}/gu, (c) => c.toUpperCase());
}

function md(text: string) {
  return text.replace(/([\\`*_[\]<>|#])/g, "\\$1").replace(/\s+/g, " ").trim();
}

function homeMarkdown(origin: string) {
  const list = names.map((c) => `- [${label(c)}](${origin}/${encodeURIComponent(c)})`);
  return [
    "# Most Followed GitHub Users by Country",
    "",
    "The 50 most followed GitHub users in each country, ranked by follower count.",
    "",
    "## Countries",
    "",
    ...list,
    "",
  ].join("\n");
}

async function countryMarkdown(origin: string, country: string, env: Env) {
  const api = new URL("most_followed_users", env.VITE_API_BASE_URL || DEFAULT_API);
  api.searchParams.set("country", country);
  const response = await fetch(api, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`API responded ${response.status}`);
  const users = ((await response.json()) as User[]).filter((u) => u.login);
  const rows = users.map((u, i) => {
    const name = md(u.name || u.login);
    const bio = u.bio ? ` - ${md(u.bio)}` : "";
    return `${i + 1}. [${name}](https://github.com/${u.login}) (@${u.login}), ${u.followers.totalCount.toLocaleString("en")} followers${bio}`;
  });
  return [
    `# Most Followed GitHub Users in ${label(country)}`,
    "",
    `Ranked by follower count. [All countries](${origin}/)`,
    "",
    ...(rows.length ? rows : ["No users found."]),
    "",
  ].join("\n");
}

function markdownResponse(body: string, status = 200) {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Vary": "Accept",
      "Link": LINKS,
      // Rough estimate: ~4 characters per token.
      "x-markdown-tokens": String(Math.ceil(body.length / 4)),
    },
  });
}

export const onRequest = async ({ request, env, next }: PagesContext) => {
  const url = new URL(request.url);
  const segments = url.pathname.split("/").filter(Boolean);

  if (request.method === "GET" && wantsMarkdown(request)) {
    if (segments.length === 0) return markdownResponse(homeMarkdown(url.origin));
    let country: string | undefined;
    try {
      country = segments.length === 1 ? decodeURIComponent(segments[0]).trim().toLowerCase() : undefined;
    } catch {
      country = undefined;
    }
    if (country) {
      try {
        return markdownResponse(await countryMarkdown(url.origin, country, env));
      } catch (error) {
        return markdownResponse(`# Error\n\nCould not load users for ${md(country)}: ${md(String(error))}\n`, 502);
      }
    }
    return markdownResponse("# Page not found\n", 404);
  }

  const response = await next();
  const headers = new Headers(response.headers);
  headers.append("Link", LINKS);
  headers.append("Vary", "Accept");
  return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
};
