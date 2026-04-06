"use client";

import { resolveMediaUrl } from "@/lib/utils";
import { chatPath } from "@/lib/channelSlug";
import { useChannel } from "@/hooks/useChannel";
import { useRouter } from "next/navigation";
import { WorkspaceFile, formatTime } from "./dmUtils";

interface Props {
    files: WorkspaceFile[];
    loading: boolean;
    starredOnly?: boolean;
}

export function FilesView({ files, loading, starredOnly = false }: Props) {
    const { setCurrentChannel } = useChannel();
    const router = useRouter();

    // "Starred" toggle: since we don't have a starred flag on files yet,
    // show an empty state when starredOnly is true (no starred files)
    const visibleFiles = starredOnly ? [] : files;

    if (loading) return <div className="flex items-center justify-center h-full text-gray-400 text-sm">Loading…</div>;
    if (visibleFiles.length === 0) return (
        <div className="flex items-center justify-center h-full text-gray-400 text-sm px-4 text-center">
            {starredOnly ? "No starred files yet." : "No files uploaded this week."}
        </div>
    );

    return (
        <div className="flex flex-col">
            {visibleFiles.map((file) => {
                const ext = file.name.includes(".") ? file.name.split(".").pop()?.toUpperCase() ?? "FILE" : "FILE";
                const isImage = file.mime_type?.startsWith("image/");
                const fileUrl = resolveMediaUrl(file.url);
                const contextLabel = file.is_dm ? "Direct message" : `# ${file.channel_name}`;
                return (
                    <div
                        key={file.id}
                        className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                        onClick={() => { setCurrentChannel(file.channel_id); router.push(`${chatPath(file.channel_id, file.is_dm)}?messageId=${file.message_id}`); }}
                    >
                        {isImage && fileUrl ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={fileUrl} alt={file.name} className="w-10 h-10 rounded object-cover shrink-0 border border-gray-200" />
                        ) : (
                            <div className="w-10 h-10 rounded bg-[#e8e8e8] flex items-center justify-center text-[10px] font-bold text-gray-500 shrink-0">{ext}</div>
                        )}
                        <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                            <div className="flex items-center gap-1 text-xs text-gray-500">
                                <span className="truncate">{file.creator_name}</span>
                                <span>·</span>
                                <span className="text-[#611f69] font-medium truncate">{contextLabel}</span>
                                <span>·</span>
                                <span className="shrink-0">{formatTime(file.created_at)}</span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
