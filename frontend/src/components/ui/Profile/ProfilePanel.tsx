"use client";

// auth: KJR

import React, { useRef } from "react";
import { FiPlus } from "react-icons/fi";

export type UserProfile = {
    name: string;
    name1: string;
    avatar: string;
    email: string;
    status: "online" | "offline";
    lastSeen: string;
};

type ProfilePanelProps = {
    user: UserProfile;
    onClose: () => void;
    onEditProfile?: () => void;
};

export const ProfilePanel: React.FC<ProfilePanelProps> = ({ user, onClose, onEditProfile }) => {
    const ref = useRef<HTMLDivElement>(null);

    return (
        <div
            ref={ref}
            className="w-full h-full bg-white text-black overflow-y-auto rounded-br-lg"
        >
            {/* Header */}
            <div className="flex justify-between items-center h-[49px] pr-4 pl-3 border-b border-gray-200">
                <h2 className="text-[18px] font-semibold text-zinc-800">Profile</h2>
                <button
                    onClick={onClose}
                    className="text-gray-600 w-7 h-7 flex items-center justify-center rounded hover:bg-gray-200 transition cursor-pointer"
                >
                    ✕
                </button>
            </div>

            {/* Avatar - fixed size, centered */}
            <div className="w-full flex justify-center items-center py-4 bg-[#f7f7f7]">
                <img
                    src={user.avatar || "/images/profilePanel/user.png"}
                    alt="user_avatar"
                    className="w-[160px] h-[160px] object-cover rounded-lg flex-shrink-0"
                    onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = "/images/profilePanel/user.png";
                    }}
                />
            </div>

            {/* User info */}
            <div className="p-4 flex flex-col">
                <div className="flex justify-between items-start mb-2">
                    <h3 className="text-[22px] font-semibold text-zinc-900">{user.name}</h3>
                    {onEditProfile && (
                        <button
                            onClick={onEditProfile}
                            className="text-[15px] text-[#1264A3] font-bold hover:underline cursor-pointer"
                        >
                            Edit
                        </button>
                    )}
                </div>

                <button className="flex items-center gap-1 text-[15px] font-medium text-[#1264A3] cursor-pointer mb-3">
                    <FiPlus className="text-[16px]" /> Add name pronunciation
                </button>

                <div className="flex items-center my-1 gap-2">
                    <img src="/active,-notifications-snoozed.svg" alt="status" className="w-4 h-4" />
                    <span className="text-gray-800 text-[15px]">Active, notifications snoozed</span>
                </div>

                <div className="text-gray-800 flex items-center my-2 gap-2 text-[15px]">
                    <span>🕐</span>
                    <span>{user.lastSeen}</span>
                </div>

                <div className="flex gap-2 mt-3">
                    <button className="flex flex-1 items-center justify-center gap-1 px-3 h-9 border border-gray-400 rounded-lg text-gray-800 text-[15px] font-semibold hover:bg-gray-100 cursor-pointer">
                        Set a status
                    </button>
                    <button className="flex flex-1 relative items-center justify-center gap-1 px-3 h-9 border border-gray-400 rounded-lg text-gray-800 text-[15px] font-semibold hover:bg-gray-100 cursor-pointer">
                        View as
                        <span className="text-[10px] ml-1">▾</span>
                    </button>
                    <button className="flex items-center px-2 h-9 border border-gray-400 rounded-lg text-gray-900 hover:bg-gray-100 cursor-pointer">
                        ···
                    </button>
                </div>
            </div>

            {/* Contact */}
            <div className="border-t border-gray-300 p-4">
                <div className="flex justify-between items-center mb-4">
                    <p className="text-[15px] text-gray-800 font-bold">Contact information</p>
                    <button className="text-[15px] text-[#1264A3] font-bold hover:underline cursor-pointer">Edit</button>
                </div>
                <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center bg-gray-100 rounded-sm text-gray-700 w-9 h-9 text-sm">✉</span>
                    <div>
                        <p className="text-[13px] font-semibold text-gray-600">Email Address</p>
                        <p className="text-[#1264A3] text-[15px] hover:underline cursor-pointer">{user.email}</p>
                    </div>
                </div>
            </div>

            {/* About me */}
            <div className="border-t border-gray-300 p-4">
                <div className="flex justify-between mb-4">
                    <p className="text-[15px] text-gray-800 font-bold">About me</p>
                    <button className="text-[15px] text-[#1264A3] font-bold hover:underline cursor-pointer">Edit</button>
                </div>
                <button className="flex items-center gap-1 text-[15px] font-medium text-[#1264A3] cursor-pointer">
                    <FiPlus className="text-[16px]" /> Add Start Date
                </button>
            </div>
        </div>
    );
};
