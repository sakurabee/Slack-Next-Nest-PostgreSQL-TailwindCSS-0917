"use client";

interface Props {
    value: string;
    isTyping: boolean;
    isFocused: boolean;
    isValidEmail: boolean;
    isEditingEmail: boolean;
    isDuplicate: boolean;
    onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
    onFocus: () => void;
    onBlur: () => void;
    onKeyDown: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
    onSuggestionClick: () => void;
    onConfirmEmail: () => void;
}

export function EmailInputArea({
    value, isTyping, isFocused, isValidEmail, isEditingEmail, isDuplicate,
    onChange, onFocus, onBlur, onKeyDown, onSuggestionClick, onConfirmEmail,
}: Props) {
    return (
        <>
            <div className="w-full rounded-[8px] border border-[#3f3f3f] bg-[#1d1c1d] px-[12px] py-[10px] text-white outline-none transition-all duration-[120ms] focus-within:ring-4 focus-within:ring-[#1f4655] focus-within:border-[#1d9bf0]" style={{ position: "relative" }}>
                {isTyping && (
                    <div className="absolute top-[10px] right-[12px]">
                        <svg className="w-[16px] h-[16px] spinner" viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.25)" strokeWidth="3" />
                            <path d="M22 12a10 10 0 00-10-10" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                    </div>
                )}
                <textarea
                    value={value}
                    onChange={onChange}
                    onFocus={onFocus}
                    onBlur={onBlur}
                    onKeyDown={onKeyDown}
                    placeholder="Ex.ellis@gmail.com maria@gmail.com"
                    className="w-full bg-transparent outline-none border-none resize-none text-[14px] text-[#ffff] leading-[1.5]"
                    rows={3}
                />
            </div>

            {isFocused && value && !isEditingEmail && (
                <div onMouseDown={onSuggestionClick} className="mt-[8px] w-full rounded-[8px] border border-[#d1d5db] bg-[#e5e7eb] text-[#1f2937] px-[12px] py-[10px] text-[14px] cursor-pointer hover:bg-[#dcdfe3] transition flex gap-[5px] justify--center items-center">
                    <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M22 2L11 13" />
                        <path d="M22 2L15 22L11 13L2 9L22 2Z" />
                    </svg>
                    {isValidEmail ? value : "Keep typing a full email"}
                </div>
            )}

            {isDuplicate && (
                <p className="mt-[6px] text-red-500 text-[12px]">
                    This email address has already been added (email addresses are case-sensitive).
                </p>
            )}

            {isEditingEmail && (
                <div className="mt-[8px]">
                    <textarea
                        value={value}
                        onChange={(e) => onChange(e)}
                        onBlur={onConfirmEmail}
                        onKeyDown={onKeyDown}
                        className="w-full rounded-[8px] border border-[#1a1d21] bg-[#1d1c1d] px-[12px] py-[10px]"
                        placeholder="Enter email"
                    />
                </div>
            )}
        </>
    );
}
