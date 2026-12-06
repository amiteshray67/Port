export const basePath = import.meta.env.BASE_URL || "/";

export function withBase(path: string): string {
  if (!path) return path;
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;

  const base = basePath.endsWith("/") ? basePath : `${basePath}/`;
  const cleanPath = path.startsWith("/") ? path.slice(1) : path;

  if (cleanPath === "") return base;
  return `${base}${cleanPath}`.replace(/\/{2,}/g, "/");
}

export function absoluteUrl(path: string, site = "https://amiteshray.com"): string {
  return new URL(withBase(path), site).toString();
}
