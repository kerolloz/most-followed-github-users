export const SITE_URL = (
  import.meta.env.VITE_SITE_URL || "https://gh-most-followed.pages.dev"
).replace(/\/$/, "");

export const SITE_NAME = "Most Followed GitHub Users";

/** "united states" -> "United States", "uae" -> "UAE". */
export function countryLabel(value: string) {
  if (/^\p{L}{2,3}$/u.test(value)) return value.toUpperCase();
  return value.replace(/(^|\s)\p{L}/gu, (c) => c.toUpperCase());
}

function setAttr(selector: string, attr: string, value: string) {
  document.head.querySelector(selector)?.setAttribute(attr, value);
}

/** Update the static SEO tags from index.html for the current route. */
export function setPageMeta(meta: { title: string; description: string; path: string }) {
  const url = `${SITE_URL}${meta.path}`;
  document.title = meta.title;
  setAttr('meta[name="description"]', "content", meta.description);
  setAttr('link[rel="canonical"]', "href", url);
  setAttr('meta[property="og:url"]', "content", url);
  setAttr('meta[property="og:title"]', "content", meta.title);
  setAttr('meta[property="og:description"]', "content", meta.description);
}
