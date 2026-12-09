// Flag SVGs from flag-icons, emitted as separate files (see vite.config.ts)
// so each one is only downloaded when an <img> needs it.
const files = import.meta.glob<string>("/node_modules/flag-icons/flags/4x3/*.svg", {
  eager: true,
  query: "?url",
  import: "default",
});

const byCode = Object.fromEntries(
  Object.entries(files).map(([path, url]) => [path.slice(-6, -4), url])
);

export function flagUrl(code: string | undefined) {
  return code ? byCode[code] : undefined;
}
