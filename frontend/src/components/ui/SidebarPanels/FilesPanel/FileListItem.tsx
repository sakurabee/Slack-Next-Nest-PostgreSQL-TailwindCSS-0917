"use client";

import { resolveMediaUrl } from "@/lib/utils";

type WorkspaceFile = { id: number; name: string; mime_type: string; url: string; creator_name: string; channel_name: string; is_dm: boolean; created_at: string };

type Props = { file: WorkspaceFile; formatTime: (d: string) => string; onClick: () => void };

export function FileListItem({ file, formatTime, onClick }: Props) {
    const ext = file.name.includes(".") ? file.name.split(".").pop()?.toUpperCase() ?? "FILE" : "FILE";
    const isImage = file.mime_type?.startsWith("image/");
    const fileUrl = resolveMediaUrl(file.url);
    const contextLabel = file.is_dm ? "Direct message" : `# ${file.channel_name}`;

    return (
        <div className="flex items-center gap-3 px-3 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer rounded" onClick={onClick}>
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
            <div className="flex items-center gap-2 shrink-0">
                <button className="text-gray-300 hover:text-yellow-400 transition" onClick={(e) => e.stopPropagation()}>★</button>
                <button className="text-gray-300 hover:text-gray-600 transition" onClick={(e) => e.stopPropagation()}>⋯</button>
            </div>
        </div>
    );
}
