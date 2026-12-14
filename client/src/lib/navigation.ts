const baseUrl = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

export function getAppPath(pathname = window.location.pathname) {
  const basePath = baseUrl === "/" ? "" : baseUrl.replace(/\/$/, "");

  if (basePath && pathname.startsWith(basePath)) {
    const relativePath = pathname.slice(basePath.length);
    return relativePath ? `/${relativePath.replace(/^\/+/, "")}` : "/";
  }

  return pathname || "/";
}

export function getAppUrl(path = "/") {
  const normalizedPath = path === "/" ? "" : path.replace(/^\/+/, "");
  return `${baseUrl}${normalizedPath}`;
}

export function navigateTo(path: string) {
  window.history.pushState({}, "", getAppUrl(path));
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}
