"use client";

interface Props {
    image: string | null;
    isUploading: boolean;
    onTrigger: () => void;
}

export function UploadArea({ image, isUploading, onTrigger }: Props) {
    return (
        <div className="relative w-full h-[450px] rounded-[10px] border border-dashed border-[#3f3f3f] flex items-center justify-center overflow-hidden">
            {!isUploading && image && (
                <img src={image} alt="preview" className="absolute inset-0 w-full h-full object-cover" />
            )}
            {!isUploading && !image && (
                <div className="flex flex-col items-center justify-center text-center">
                    <div className="mb-[16px] w-[64px] h-[64px] bg-[#2b2a2b] rounded-[12px] flex items-center justify-center">
                        <svg viewBox="0 0 24 24" className="w-[32px] h-[32px] fill-[#9b9b9b]">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                        </svg>
                    </div>
                    <p className="text-[14px] text-[#b9b9b9] mb-[12px]">Drag and drop your photo</p>
                    <button
                        onClick={onTrigger}
                        className="h-[32px] px-[14px] rounded-[6px] cursor-pointer border border-[#3f3f3f] text-[13px] text-[#ffffff] font-medium bg-[#2b2a2b] hover:bg-[#343334] hover:text-[#A9A9A9]"
                    >
                        Upload file
                    </button>
                </div>
            )}
            {isUploading && (
                <div className="absolute inset-0 flex items-center justify-center">
                    <svg className="w-[50px] h-[50px] spinner" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.25)" strokeWidth="3" />
                        <path d="M22 12a10 10 0 00-10-10" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                </div>
            )}
        </div>
    );
}
