/**
 * URL obfuscation for channel routes.
 *
 * Workspace channels → /chat/defafgtrdw-fcfs-<encoded>
 * DM channels        → /chat/xcdvdad-df-<encoded>
 *
 * Prefixes use only URL-safe characters (no @, #, %, etc.) so Next.js
 * never percent-encodes them and params.id always matches exactly.
 *
 * The numeric ID is base64url-encoded (no +/= padding) so the full slug
 * is safe in a URL path segment without any escaping.
 */

const WS_PREFIX = "defafgtrdw-fcfs-";
const DM_PREFIX = "xcdvdad-df-";

function b64urlEncode(n: number): string {
    const b64 =
        typeof window !== "undefined"
            ? btoa(String(n))
            : Buffer.from(String(n)).toString("base64");
    // Convert standard base64 → base64url (URL-safe, no padding)
    return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=/g, "");
}

function b64urlDecode(s: string): number {
    // Convert base64url → standard base64 and restore padding
    let b64 = s.replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4 !== 0) b64 += "=";
    const str =
        typeof window !== "undefined"
            ? atob(b64)
            : Buffer.from(b64, "base64").toString("utf8");
    return Number(str);
}

/** Encode a numeric channel ID into an obfuscated URL slug. */
export function encodeChannelId(id: number, isDM: boolean): string {
    const prefix = isDM ? DM_PREFIX : WS_PREFIX;
    return `${prefix}${b64urlEncode(id)}`;
}

/** Decode an obfuscated slug back to { id, isDM }. Returns null if not a valid slug. */
export function decodeChannelSlug(slug: string): { id: number; isDM: boolean } | null {
    // Also handle percent-encoded variants in case of legacy URLs
    const decoded = decodeURIComponent(slug);

    for (const [prefix, isDM] of [[WS_PREFIX, false], [DM_PREFIX, true]] as const) {
        if (decoded.startsWith(prefix)) {
            const id = b64urlDecode(decoded.slice(prefix.length));
            if (!Number.isNaN(id) && id > 0) return { id, isDM };
        }
    }

    // Fallback: plain numeric ID (backwards compat)
    const n = Number(decoded);
    if (!Number.isNaN(n) && n > 0) return { id: n, isDM: false };
    return null;
}

/** Build the full /chat/... path for a channel. */
export function chatPath(id: number, isDM: boolean): string {
    return `/chat/${encodeChannelId(id, isDM)}`;
}
