import { getHttpOrigin } from "@/config/publicBackend";

/** Turn API-relative paths (e.g. `/image/avatar/x`) into a full URL for `<img src>`. */
export function resolveMediaUrl(path: string | null | undefined): string | undefined {
  if (!path) return undefined;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (path.startsWith("/")) return `${getHttpOrigin()}${path}`;
  return path;
}
