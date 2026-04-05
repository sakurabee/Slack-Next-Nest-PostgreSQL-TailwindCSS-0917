import { useState, useCallback, useEffect } from "react";
import { api } from "@/services/api";
import { useChannel } from "@/hooks/useChannel";

/**
 * Manages the set of bookmarked message IDs for the current user
 * within the current workspace.
 */
export function useBookmarks() {
    const { currentWorkspaceId } = useChannel();
    const [bookmarkedIds, setBookmarkedIds] = useState<Set<number>>(new Set());
    const [loading, setLoading] = useState(false);

    // Load bookmarks whenever workspace changes
    useEffect(() => {
        if (!currentWorkspaceId) return;
        setLoading(true);
        api
            .get<{ ok: boolean; messageIds: number[] }>(
                `/messages/bookmarks?workspace_id=${currentWorkspaceId}`
            )
            .then((res) => {
                if (res?.ok) setBookmarkedIds(new Set(res.messageIds ?? []));
            })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, [currentWorkspaceId]);

    const toggleBookmark = useCallback(async (messageId: number) => {
        // Optimistic update
        setBookmarkedIds((prev) => {
            const next = new Set(prev);
            if (next.has(messageId)) next.delete(messageId);
            else next.add(messageId);
            return next;
        });

        try {
            const res = await api.post<{ ok: boolean; bookmarked: boolean }>(
                `/messages/${messageId}/bookmark`
            );
            if (res?.ok) {
                setBookmarkedIds((prev) => {
                    const next = new Set(prev);
                    if (res.bookmarked) next.add(messageId);
                    else next.delete(messageId);
                    return next;
                });
            }
        } catch {
            // Revert optimistic update on error
            setBookmarkedIds((prev) => {
                const next = new Set(prev);
                if (next.has(messageId)) next.delete(messageId);
                else next.add(messageId);
                return next;
            });
        }
    }, []);

    return { bookmarkedIds, toggleBookmark, loading };
}
