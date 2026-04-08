"use client";

export function SocialButtons() {
    return (
        <div className="flex justify-center gap-3 py-6">
            <button className="flex flex-row justify-center items-center gap-2 w-49 h-11 bg-white border-2 border-[#B6B6B7] rounded-lg text-4.5 text-[#1d1c1d] hover:cursor-pointer hover:shadow-[0_1px_4px_rgba(0,0,0,0.3)]">
                <img src="/auth/Google.svg" className="h-5 w-5" alt="Google" /> Google
            </button>
            <button className="flex flex-row justify-center items-center gap-2 w-49 h-11 bg-white border-2 border-[#B6B6B7] rounded-lg text-4.5 text-[#1d1c1d] hover:cursor-pointer hover:shadow-[0_1px_4px_rgba(0,0,0,0.3)]">
                <img src="/auth/Apple.svg" className="h-5 w-5 mb-1" alt="Apple" /><span className="ml-1">Apple</span>
            </button>
        </div>
    );
}
