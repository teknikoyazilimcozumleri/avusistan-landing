/** Prefix an internal path with the GitHub Pages base URL. */
function basePath(): string {
  const raw = import.meta.env.BASE_URL || "/";
  if (raw === "/") return "/";
  return raw.endsWith("/") ? raw : `${raw}/`;
}

export function href(path = "/"): string {
  const base = basePath();
  if (path === "/" || path === "") return base;

  const hashIndex = path.indexOf("#");
  const hash = hashIndex >= 0 ? path.slice(hashIndex) : "";
  const pure = (hashIndex >= 0 ? path.slice(0, hashIndex) : path).replace(/^\//, "");

  if (!pure) return `${base}${hash}`;
  return `${base}${pure}${hash}`;
}

export function isCurrent(pathname: string, path: string): boolean {
  const normalize = (value: string) => {
    if (value.length > 1 && value.endsWith("/")) return value.slice(0, -1);
    return value || "/";
  };

  return normalize(pathname) === normalize(href(path));
}
