// WebMCP: expose the site's main actions as tools for in-browser AI agents.
// https://webmachinelearning.github.io/webmcp/

import countries from "../assets/countries.json";
import api from "../services/api";
import { countryPath, navigate } from "./router.svelte";

interface ToolResult {
  content: { type: "text"; text: string }[];
}

interface Tool {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  execute: (input: Record<string, unknown>) => Promise<ToolResult>;
}

interface ModelContext {
  registerTool: (tool: Tool, options?: { signal?: AbortSignal }) => Promise<unknown> | void;
}

const names = Object.keys(countries);
const text = (value: unknown): ToolResult => ({
  content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value) }],
});

function toCountry(input: Record<string, unknown>) {
  const country = String(input.country ?? "").trim().toLowerCase();
  if (!names.includes(country)) {
    throw new Error(`Unknown country "${country}". Call list_countries for supported names.`);
  }
  return country;
}

const tools: Tool[] = [
  {
    name: "list_countries",
    description: "List the countries this site has rankings for (lowercase English names).",
    inputSchema: { type: "object", properties: {} },
    execute: async () => text(names),
  },
  {
    name: "get_most_followed_users",
    description:
      "Get the most followed GitHub users in a country, ranked by follower count (highest first).",
    inputSchema: {
      type: "object",
      properties: {
        country: { type: "string", description: 'Country name from list_countries, e.g. "egypt".' },
        limit: { type: "integer", minimum: 1, maximum: 50, default: 10 },
      },
      required: ["country"],
    },
    execute: async (input) => {
      const country = toCountry(input);
      const limit = Math.min(Math.max(Number(input.limit) || 10, 1), 50);
      const users = await api.getMostFollowedUsers(country);
      return text(
        users.slice(0, limit).map((u, i) => ({
          rank: i + 1,
          login: u.login,
          name: u.name || u.login,
          followers: u.followers.totalCount,
          profile: `https://github.com/${u.login}`,
        }))
      );
    },
  },
  {
    name: "show_country",
    description: "Open the ranking page for a country in this tab.",
    inputSchema: {
      type: "object",
      properties: { country: { type: "string", description: "Country name from list_countries." } },
      required: ["country"],
    },
    execute: async (input) => {
      const country = toCountry(input);
      navigate(countryPath(country));
      return text(`Showing the most followed GitHub users in ${country}.`);
    },
  },
];

export function registerWebMcpTools() {
  const context = ((document as unknown as { modelContext?: ModelContext }).modelContext ??
    (navigator as unknown as { modelContext?: ModelContext }).modelContext) as
    | ModelContext
    | undefined;
  if (!context?.registerTool) return;
  for (const tool of tools) {
    Promise.resolve(context.registerTool(tool)).catch((error) =>
      console.warn(`WebMCP: could not register ${tool.name}`, error)
    );
  }
}
