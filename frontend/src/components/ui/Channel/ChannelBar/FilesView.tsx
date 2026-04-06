"use client";

import { useState } from "react";

type FileItem = { url: string; name: string; mime?: string };

export function FilesPreview({ images }: { images: FileItem[] }) {
    return (
        <div className="absolute top-full left-0 mt-1 w-[320px] rounded-xl bg-background shadow-xl border border-gray-200 p-3 z-50">
            <p className="text-[13px] font-semibold text-foreground mb-2">Photos and videos</p>
            {images.length === 0 ? <p className="text-[12px] text-gray-400">No images in this channel yet.</p> : (
                <div className="flex gap-2 flex-wrap">
                    {images.slice(0, 4).map((img, i) => (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img key={i} src={img.url} alt={img.name} className="w-[80px] h-[60px] object-cover rounded-md" />
                    ))}
                </div>
            )}
        </div>
    );
}

export function FilesView({ images, others }: { images: FileItem[]; others: FileItem[] }) {
    const [search, setSearch] = useState("");
    const filteredImgs = images.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));
    const filteredOthers = others.filter((f) => f.name.toLowerCase().includes(search.toLowerCase()));

    return (
        <div className="h-[100vh] overflow-y-auto bg-white px-4 py-4">
            <div className="flex items-center gap-4 border border-gray-300 rounded-md px-3 py-1.5 mb-5 focus-within:border-[#1264a3] focus-within:ring-4 focus-within:ring-[#B2CBDE]">
                <img src="/images/channel/search.svg" className="w-[20px] h-[20px] opacity-65" alt="" />
                <input type="text" placeholder="Search files" value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 outline-none text-[14px] text-[#1d1c1d] placeholder-gray-400 bg-transparent" />
            </div>
            {filteredImgs.length > 0 && (
                <div className="mb-6 mt-8">
                    <p className="text-[14px] font-semibold text-[#1d1c1d] mb-3">Photos and videos</p>
                    <div className="flex flex-wrap gap-3">
                        {filteredImgs.map((f, i) => (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img key={i} src={f.url} alt={f.name} className="w-[160px] h-[120px] object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity" />
                        ))}
                    </div>
                </div>
            )}
            {filteredOthers.length > 0 && (
                <div>
                    <p className="text-[14px] font-semibold text-[#1d1c1d] mb-3">Files</p>
                    <div className="flex flex-col gap-2">
                        {filteredOthers.map((f, i) => (
                            <div key={i} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer">
                                <span className="text-2xl">📎</span>
                                <span className="text-[14px] text-[#1d1c1d] truncate">{f.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
            {filteredImgs.length === 0 && filteredOthers.length === 0 && (
                <div className="flex flex-col items-center justify-center py-16 text-gray-400 gap-2">
                    <p className="text-sm">No files in this channel yet.</p>
                </div>
            )}
        </div>
    );
}
