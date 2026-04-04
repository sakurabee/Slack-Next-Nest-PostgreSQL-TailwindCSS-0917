import React from "react";
import { emoticonCatalog, emoticonImagePath } from "@/temp/emoticonCatalog";
import { MentionUser } from "@/components/ui/Message/MentionPicker";

// Build a lookup map from :code: → image path
const emoticonByCode = new Map(
    emoticonCatalog.map((e) => [e.code, e])
);

export type MentionCallbacks = {
    onHover?: (user: MentionUser, rect: DOMRect) => void;
    onLeave?: () => void;
    onClick?: (user: MentionUser) => void;
};

/**
 * Renders message content with:
 * - @channel → red highlight
 * - @everyone → orange highlight
 * - @<name/display_name match> → interactive blue highlight (hover card + click profile)
 * - @<unmatched token> → plain text
 * - :emoji-code: → inline emoji image
 */
export function renderMentions(
    content: string,
    members: MentionUser[] = [],
    callbacks?: MentionCallbacks,
): React.ReactNode[] {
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

        // Match against member names
        const token = part.slice(1).toLowerCase();
        const matchedUser = members.find(
            (m) =>
                (m.name ?? "").toLowerCase() === token ||
                (m.display_name ?? "").toLowerCase() === token ||
                (m.display_name ?? "").toLowerCase().replace(/\s+/g, "") === token ||
                (m.name ?? "").toLowerCase().replace(/\s+/g, "") === token,
        );

        if (matchedUser) {
            return (
                <span
                    key={i}
                    className="bg-blue-100 text-blue-600 rounded px-0.5 font-medium cursor-pointer hover:bg-blue-200 transition-colors"
                    onMouseEnter={(e) => {
                        callbacks?.onHover?.(matchedUser, (e.currentTarget as HTMLElement).getBoundingClientRect());
                    }}
                    onMouseLeave={() => callbacks?.onLeave?.()}
                    onClick={() => callbacks?.onClick?.(matchedUser)}
                >
                    {part}
                </span>
            );
        }

        // No matching member — render as plain text
        return part;
    });
}
