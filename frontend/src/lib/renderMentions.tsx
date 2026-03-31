import React from "react";
import { emoticonCatalog, emoticonImagePath } from "@/temp/emoticonCatalog";

// Build a lookup map from :code: → image path
const emoticonByCode = new Map(
    emoticonCatalog.map((e) => [e.code, e])
);

/**
 * Renders message content with:
 * - @channel → red highlight
 * - @everyone → orange highlight
 * - @username → blue highlight
 * - :emoji-code: → inline emoji image
 */
export function renderMentions(content: string): React.ReactNode[] {
    // Split on @mentions and :emoji-code: tokens
    const parts = content.split(/((?:@\S+)|(?::[a-z0-9_-]+:))/g);
    return parts.map((part, i) => {
        // Emoji shortcode :code:
        if (part.startsWith(":") && part.endsWith(":") && part.length > 2) {
            const code = part.slice(1, -1);
            const entry = emoticonByCode.get(code);
            if (entry) {
                return (
                    <img
                        key={i}
                        src={emoticonImagePath(entry)}
                        alt={entry.title}
                        title={entry.title}
                        className="inline-block w-5 h-5 align-middle mx-0.5"
                    />
                );
            }
            // Unknown code — render as plain text
            return part;
        }

        if (!part.startsWith("@")) return part;

        if (part === "@channel") {
            return (
                <span key={i} className="bg-red-100 text-red-600 rounded px-0.5 font-medium">
                    {part}
                </span>
            );
        }
        if (part === "@everyone") {
            return (
                <span key={i} className="bg-orange-100 text-orange-600 rounded px-0.5 font-medium">
                    {part}
                </span>
            );
        }
        return (
            <span key={i} className="bg-blue-100 text-blue-600 rounded px-0.5 font-medium">
                {part}
            </span>
        );
    });
}
