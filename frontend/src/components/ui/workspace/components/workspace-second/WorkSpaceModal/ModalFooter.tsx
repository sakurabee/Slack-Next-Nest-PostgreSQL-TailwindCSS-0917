"use client";

interface Props {
    image: string | null;
    isLoading: boolean;
    onClose: () => void;
    onSave: () => void;
}

export function ModalFooter({ image, isLoading, onClose, onSave }: Props) {
    return (
        <>
            {/* Preview */}
            <div className="mb-[20px]">
                <p className="text-[12px] text-[#9b9b9b] mb-[10px]">Preview</p>
                <div className="flex items-center gap-[12px]">
                    <div className="w-[40px] h-[40px] rounded-[8px] overflow-hidden bg-[#2b2a2b] flex-shrink-0">
                        {image && <img src={image} alt="thumbnail" className="w-full h-full object-cover" />}
                    </div>
                    <div className="flex items-baseline gap-[8px] leading-none">
                        <span className="text-[14px] font-medium text-[#ffff]">Takumi Sakamoto</span>
                        <span className="text-[12px] text-[#9b9b9b]">11:02 PM</span>
                    </div>
                </div>
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-[12px]">
                <button
                    onClick={onClose}
                    className="h-[36px] px-[16px] text-[#ffffff] rounded-[8px] bg-[#2b2a2b] cursor-pointer border border-[#3f3f3f] text-[14px] font-medium hover:bg-[#ffff] hover:text-[#2b2a2b] transition-all duration-150"
                >
                    Cancel
                </button>
                <button
                    onClick={onSave}
                    disabled={isLoading}
                    className="h-[36px] px-[16px] rounded-[8px] bg-[#007a5a] text-[#ffffff] text-[14px] font-semibold border-none focus:outline-none cursor-pointer transition-all duration-150"
                >
                    {isLoading ? (
                        <svg className="w-[16px] h-[16px] spinner" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.3)" strokeWidth="3" />
                            <path d="M22 12a10 10 0 00-10-10" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                    ) : "Save"}
                </button>
            </div>
        </>
    );
}
