"use client";

import { useState, useCallback } from "react";
import { MessageFile } from "@/types/message";
import { resolveMediaUrl } from "@/lib/utils";
import { getApiBaseUrl } from "@/config/publicBackend";

async function downloadFileWithAuth(storedFilename: string, originalName: string) {
    const token = typeof window !== "undefined" ? localStorage.getItem("accessToken") : null;
    const url = `${getApiBaseUrl()}/messages/download/${encodeURIComponent(storedFilename)}`;
    const res = await fetch(url, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
    if (!res.ok) { console.error("Download failed:", res.status); return; }
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl; a.download = originalName;
    document.body.appendChild(a); a.click(); a.remove();
    URL.revokeObjectURL(blobUrl);
}

export function FileAttachment({ file }: { file: MessageFile }) {
    const [downloading, setDownloading] = useState(false);
    const fileName = file.name ?? "file";
    const storedFilename = file.url?.split("/").pop() ?? fileName;
    const fileUrl = file.url ? resolveMediaUrl(file.url) : undefined;
    const isImage = file.mime_type?.startsWith("image/");

    const handleDownload = useCallback(async () => {
        setDownloading(true);
        await downloadFileWithAuth(storedFilename, fileName);
        setDownloading(false);
    }, [storedFilename, fileName]);

    if (isImage && fileUrl) {
        return (
            <div className="border border-gray-200 rounded-lg overflow-hidden max-w-[360px] bg-[#f8f8f8]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={fileUrl} alt={fileName} className="max-w-full max-h-64 object-contain block cursor-pointer" onClick={handleDownload} />
                <div className="flex items-center justify-between px-3 py-1.5 border-t border-gray-200">
                    <span className="text-xs text-gray-600 truncate max-w-[260px]">{fileName}</span>
                    <button onClick={handleDownload} disabled={downloading} className="ml-2 text-xs text-[#1264a3] hover:underline disabled:opacity-50 shrink-0">{downloading ? "…" : "Download"}</button>
                </div>
            </div>
        );
    }

    const ext = fileName.includes(".") ? fileName.split(".").pop()?.toUpperCase() ?? "FILE" : "FILE";
    return (
        <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-3 py-2.5 bg-[#f8f8f8] max-w-[360px]">
            <div className="flex items-center justify-center w-10 h-10 rounded bg-[#e8e8e8] text-[11px] font-bold text-gray-500 shrink-0">{ext}</div>
            <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[#1d1c1d] truncate">{fileName}</p>
                <p className="text-xs text-gray-500">{file.mime_type ?? "file"}</p>
            </div>
            <button onClick={handleDownload} disabled={downloading} className="text-xs text-[#1264a3] hover:underline disabled:opacity-50 shrink-0">{downloading ? "…" : "Download"}</button>
        </div>
    );
}
