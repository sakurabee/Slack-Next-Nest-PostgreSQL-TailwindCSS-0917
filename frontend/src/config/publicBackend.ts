/**
 * Backend URLs for HTTP API, Socket.IO, and `/image/*` assets.
 *
 * `.env.local`:
 */

const DEFAULT_ORIGIN = "http://192.168.137.107:5000";

function stripTrailingSlashes(s: string) {
  return s.replace(/\/+$/, "");
}

/**
 * Origin for REST (`/api/*`) and static paths like `/image/*`.
 * Prefer `NEXT_PUBLIC_API_URL`; if unset, fall back to socket URL or localhost.
 */
export function getHttpOrigin(): string {
  const api = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (api) {
    return stripTrailingSlashes(api.replace(/\/api\/?$/, ""));
  }
  const sock = process.env.NEXT_PUBLIC_SOCKET_URL?.trim();
  if (sock) {
    return stripTrailingSlashes(sock);
  }
  return DEFAULT_ORIGIN;
}

/**
 * Socket.IO connects at the HTTP server root (no `/api`). Override only when the
 * socket server origin differs from the API origin.
 */
export function getSocketOrigin(): string {
  const sock = process.env.NEXT_PUBLIC_SOCKET_URL?.trim();
  if (sock) {
    return stripTrailingSlashes(sock);
  }
  return getHttpOrigin();
}

/** Axios `baseURL` (Nest `setGlobalPrefix('api')`). */
export function getApiBaseUrl(): string {
  return `${getHttpOrigin()}/api`;
}
