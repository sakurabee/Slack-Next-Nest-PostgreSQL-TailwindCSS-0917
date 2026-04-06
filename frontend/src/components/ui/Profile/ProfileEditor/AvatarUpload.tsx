"use client";

import { useRef } from "react";

type Props = { preview: string; onFileChange: (file: File) => void; onRemove: () => void };

export function AvatarUpload({ preview, onFileChange, onRemove }: Props) {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    return (
        <div className="flex w-[40%] flex-col">
            <label className="block text-[15px] text-gray-700 font-bold pb-2">Profile photo</label>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt="Avatar preview" className="w-48 h-48 object-cover rounded" />
            <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={(e) => { const f = e.target.files?.[0]; if (f) onFileChange(f); }} />
            <button type="button" onClick={() => fileInputRef.current?.click()} className="border border-[#5e5d6073] rounded-md h-9 font-bold text-[15px] text-gray-600 w-full pr-3 pl-3 mt-2 mr-3 hover:bg-gray-100 hover:shadow cursor-pointer">Upload Photo</button>
            <button type="button" className="m-auto text-[15px] mt-2 hover:underline text-[#1264A3] bg-transparent border-0 cursor-pointer" onClick={onRemove}>Remove Photo</button>
        </div>
    );
}
