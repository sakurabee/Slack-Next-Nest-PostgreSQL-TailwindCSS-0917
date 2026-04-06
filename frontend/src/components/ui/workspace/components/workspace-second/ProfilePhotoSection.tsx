"use client";

import CustomButton from "../channel_button";

interface Props {
    profileImage: string | null;
    onEditPhoto: () => void;
}

export function ProfilePhotoSection({ profileImage, onEditPhoto }: Props) {
    return (
        <div className="mb-[32px]">
            <p className="text-[14px] font-semibold text-white mb-[4px]">
                Your profile photo <span className="font-normal">(optional)</span>
            </p>
            <p className="text-[13px] text-white mb-[16px]">
                Help your teammates know they're talking to the right person.
            </p>
            <div className="mb-[14px]">
                <div className="w-[96px] h-[96px] bg-[#e8e8e8] rounded-[6px] flex items-center justify-center overflow-hidden">
                    {profileImage ? (
                        <img src={profileImage} className="w-full h-full object-cover" alt="profile" />
                    ) : (
                        <svg viewBox="0 0 24 24" className="w-full h-full fill-[#611f69]">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                        </svg>
                    )}
                </div>
            </div>
            <CustomButton
                label="Edit Photo"
                showIcon={false}
                bgColor="bg-[#2b2a2b]"
                textColor="text-white"
                hoverColor="hover:bg-[#f8f8f8] hover:text-[#2b2a2b]"
                activeColor="active:bg-[#e8e8e8]"
                height="h-[32px]"
                paddingX="px-[12px]"
                radius="rounded-[6px]"
                onClick={onEditPhoto}
            />
        </div>
    );
}
