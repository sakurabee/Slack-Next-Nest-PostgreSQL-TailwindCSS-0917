"use client";

import { ThreadPreview } from "@/types/message";
import { resolveMediaUrl } from "@/lib/utils";

type Props = {
    preview: ThreadPreview;
    onClick: () => void;
};

export default function ThreadPreviewBar({ preview, onClick }: Props) {
    if (preview.reply_count === 0) return null;

    const MAX_AVATARS = 5;
    const shown = preview.participants.slice(0, MAX_AVATARS);

    const latestAt = preview.latest_reply_at
        ? new Date(preview.latest_reply_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        : null;

    return (
        <button
            onClick={onClick}
            className="flex items-center gap-2 mt-1 px-1 py-1 rounded hover:bg-[var(--dark-background)] group text-left w-fit"
        >
            {/* Stacked avatars */}
            <div className="flex items-center">
                {shown.map((p, i) => {
                    const src = resolveMediaUrl(p.avatar) ?? "/init-avatar.png";
                    return (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                            key={p.id}
                            src={src}
                            alt={p.name}
                            title={p.name}
                            className="w-6 h-6 rounded object-cover border-2 border-white"
                            style={{ marginLeft: i === 0 ? 0 : -8, zIndex: shown.length - i }}
                        />
                    );
                })}
            </div>

            {/* Reply count */}
            <span className="text-[#1264a3] text-sm font-semibold group-hover:underline">
                {preview.reply_count} {preview.reply_count === 1 ? "reply" : "replies"}
            </span>

            {/* Last reply time */}
            {latestAt && (
                <span className="text-xs text-gray-500 group-hover:text-gray-700">
                    Last reply {latestAt}
                </span>
            )}
        </button>
    );
}
