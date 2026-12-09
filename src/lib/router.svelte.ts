// Minimal client-side router: the app only has "/" and "/:country".

let path = $state(location.pathname);

window.addEventListener("popstate", () => {
  // Hash-only navigations (rank badges) leave the pathname unchanged, so
  // nothing re-renders and the browser keeps its own scroll position.
  path = location.pathname;
});

export const route = {
  get path() {
    return path;
  },
};

export function navigate(to: string) {
  if (to === location.pathname) return;
  history.pushState(null, "", to);
  path = location.pathname;
  window.scrollTo(0, 0);
}

/** Svelte action: handle same-origin link clicks without a full page load. */
export function link(node: HTMLAnchorElement) {
  const onClick = (event: MouseEvent) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      node.target === "_blank" ||
      node.origin !== location.origin
    ) {
      return;
    }
    event.preventDefault();
    navigate(node.pathname);
  };
  node.addEventListener("click", onClick);
  return { destroy: () => node.removeEventListener("click", onClick) };
}

export function countryPath(country: string) {
  return `/${encodeURIComponent(country)}`;
}
