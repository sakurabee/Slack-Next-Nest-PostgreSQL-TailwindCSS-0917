"use client";

// auth: KJR

import React, { useState, useRef, useEffect } from "react";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { HiOutlineMicrophone } from "react-icons/hi";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/services/api";

const schema = z.object({
    name: z.string().min(1, "Unfortunately, you can’t leave this blank."),
    displayName: z.string(),
    title: z.string(),
    confirm: z.string(),
    timezone: z.string(),
    avatar: z.any().optional(),
});

export type UserProfile = {
    name: string;
    displayName: string;
    timeZone: string;
    avatarUrl?: string;
};

type ProfilePanelProps = {
    user: UserProfile;
    onClose: () => void;
};

type PatchUserResponse = {
    id: number;
    name: string;
    email: string;
    display_name?: string | null;
    avatar?: string | null;
    status?: string;
};

export const ProfileEditor: React.FC<ProfilePanelProps> = ({ user, onClose }) => {
    const { user: authUser, setSessionUser } = useAuth();
    const [preview, setPreview] = useState(user.avatarUrl ?? "/images/profilePanel/user.png");
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState<string | null>(null);

    const fileInputRef = useRef<HTMLInputElement | null>(null);

    const {
        register,
        handleSubmit,
        setValue,
        reset,
        formState: { errors },
    } = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            name: user.name,
            displayName: user.displayName,
            title: "",
            confirm: "",
            timezone: user.timeZone,
        },
    });

    useEffect(() => {
        reset({
            name: user.name,
            displayName: user.displayName,
            title: "",
            confirm: "",
            timezone: user.timeZone,
        });
        setPreview(user.avatarUrl ?? "/images/profilePanel/user.png");
    }, [user, reset]);

    const onSubmit = async (data: z.infer<typeof schema>) => {
        const userId = authUser?.id;
        if (userId === undefined || userId === null) {
            setSaveError("You must be signed in to save.");
            return;
        }
        setSaving(true);
        setSaveError(null);
        try {
            const updated = await api.patch<PatchUserResponse>(`/users/${userId}`, {
                name: data.name,
                display_name: data.displayName,
            });
            setSessionUser({
                id: updated.id,
                email: updated.email,
                name: updated.name,
                display_name: updated.display_name ?? null,
                avatar: updated.avatar ?? null,
                status: updated.status ?? null,
            });
            onClose();
        } catch {
            setSaveError("Could not save profile. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="max-w-175 bg-white shadow-xl/10 rounded-lg">
            {/* Header */}
            <div className="flex justify-between pt-5 pb-5 pr-19 pl-7 relative">
                <h2 className="text-[#1a191a] text-[22px] font-bold">Edit your profile</h2>

                <button
                    onClick={onClose}
                    className="text-[20px] absolute top-5 right-5 px-2 hover:bg-gray-200 cursor-pointer " >✕</button>
            </div>

            {/* Form */}
            <form className="pl-7 pr-7" onSubmit={handleSubmit(onSubmit)}>
                {saveError ? <p className="text-red-600 text-sm mb-3">{saveError}</p> : null}
                <div className="flex">
                    {/* Left Form Fields */}
                    <div className="pr-7 flex min-w-113 w-105 flex-col">
                        {/* Full Name */}
                        <div>
                            <label htmlFor="full-name" className="block text-[15px] text-gray-800 font-bold pb-2">Full name</label>
                            <input
                                type="text"
                                id="full-name"
                                className="w-full p-3 border border-[#5e5d6073] h-11 rounded-xl hover:outline-0 focus:border-0 focus:outline-0"
                                {...register("name")}
                            />
                            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
                        </div>

                        {/* Display Name */}
                        <div>
                            <label htmlFor="display-name" className="block text-[15px] mt-5 text-gray-800 font-bold pb-2">Display name</label>
                            <input
                                type="text"
                                id="display-name"
                                className="w-full p-3 border border-[#5e5d6073] h-11 rounded-xl hover:outline-0 focus:border-0 focus:outline-0"
                                {...register("displayName")}
                            />
                            <p className="text-[13px] text-[#5E5D60] tracking-[-0.5px] mt-1 mb-5">This could be your first name, or a nickname — however you’d like people to refer to you in Slack.</p>
                        </div>

                        {/* Title */}
                        <div>
                            <label htmlFor="Title" className="block text-[15px] text-gray-800 font-bold pb-2">Title</label>
                            <input
                                type="text"
                                id="Title"
                                className="w-full p-3 border border-[#5e5d6073] h-11 rounded-xl hover:outline-0 focus:border-0 focus:outline-0"
                                placeholder="Title"
                                {...register("title")}
                            />
                            <p className="text-[13px] text-[#5E5D60] tracking-[-0.5px] mt-1 mb-5">Let people know what you do at MIDAS.</p>
                        </div>
                        <div>
                            <label htmlFor="name-recording" className="block text-[15px] text-gray-800 font-bold pb-2">Name recording</label>
                            <button className='flex items-center border rounded-lg border-zinc-300 mb-5 gap-2 text-[15px] text-gray-800 font-bold pl-4 pr-4 h-9 cursor-pointer hover:bg-gray-100 hover:shadow'>
                                <HiOutlineMicrophone className='text-[18px] text-[#1D1C1D]' />Record Audio Clip
                            </button>
                        </div>
                    </div>

                    {/* Right Profile Picture */}
                    <div className="flex w-[40%] flex-col">
                        <label className="block text-[15px] text-gray-700 font-bold pb-2">Profile photo</label>

                        {/* Image preview */}
                        <label className="flex flex-col">
                            <img
                                src={preview}
                                alt="Avatar"
                                className="w-48 h-48"
                            />
                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) {
                                        setPreview(URL.createObjectURL(file));
                                        setValue("avatar", file);
                                    }
                                }}
                                ref={fileInputRef}
                            />
                        </label>

                        {/* Upload Photo Button */}
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="border border-[#5e5d6073] rounded-md h-9 font-bold text-[15px] text-gray-600 w-full pr-3 pl-3 mt-2 mr-3 pt-1.25 hover:bg-gray-100 hover:shadow cursor-pointer"
                        >
                            Upload Photo
                        </button>

                        {/* Remove Photo Link */}
                        <button
                            type="button"
                            className="m-auto text-[15px] mt-2 hover:underline text-[#1264A3] bg-transparent border-0 cursor-pointer"
                            onClick={() => {
                                setPreview("/images/profilePanel/user.png");
                                setValue("avatar", undefined);
                            }}
                        >
                            Remove Photo
                        </button>
                    </div>
                </div>

                {/* Other form fields (Name pronunciation, Timezone, etc.) */}
                <div>
                    <label htmlFor="name-pronunciation" className="block text-[15px] text-gray-800 font-bold pb-2">Name pronunciation</label>
                    <input
                        type="text"
                        id="name-pronunciation"
                        className="w-full p-3 border border-[#5e5d6073] h-11 rounded-xl hover:outline-0 focus:border-0 focus:outline-0"
                        placeholder="Zoe (pronounced 'zo-ee')"
                        {...register("confirm")}
                    />
                    <p className='text-[13px] text-[#5E5D60] tracking-[-0.5px] mt-1 mb-5'>This could be a phonetic pronunciation, or an example of something your name sounds like.</p>
                </div>

                <div>
                    <label htmlFor="timezone" className="block text-[15px] text-gray-800 font-bold pb-2">Time zone</label>
                    <select
                        id="timezone"
                        {...register("timezone")}
                        className="w-full pl-2 p-3 border border-[#5e5d6073] h-11 rounded-xl focus:ring-indigo-500 focus:outline-blue-500 focus-within:shadow-lg"
                    >
                        <option>{user.timeZone}</option>
                        <option>(UTC-11:00) Midway Island, American Samoa</option>
                        <option>(UTC-10:00) Aleutian Islands</option>
                        <option>(UTC-10:00) Hawaii</option>
                        <option>(UTC-09:30) Marquesas Islands</option>
                        <option>(UTC-09:00) Alaska</option>
                        <option>(UTC+09:00) Osaka, Sapporo, Tokyo</option>
                        <option>(UTC-08:00) Baja California</option>
                        <option>(UTC-08:00) Pacific Time (US and Canada)</option>
                        <option>(UTC-07:00) Arizona</option>
                        <option>(UTC-07:00) Mountain Time (US and Canada), Navajo Nation</option>
                        <option>(UTC-06:00) Central America</option>
                        <option>(UTC-06:00) Central Time (US and Canada)</option>
                    </select>
                    <p className='text-[13px] text-[#5E5D60] tracking-[-0.5px] mt-1 mb-5'>Your current time zone. Used to send summary and notification emails, for times in your activity feeds, and for reminders.</p>
                </div>

                {/* Save Button */}
                <div className="flex justify-end pt-6 pb-6 pl-7 pr-7 border-zinc-300">
                    <button type="button" onClick={onClose} className="text-[15px] border border-[#5e5d6073] rounded-md h-9 font-bold w-20 mr-3">
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={saving}
                        className="text-[15px] border border-[#5e5d6073] rounded-md h-9 font-bold text-white bg-[#007A5A] pr-3 pl-3 mr-3 cursor-pointer disabled:opacity-50"
                    >
                        {saving ? "Saving…" : "Save Changes"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default ProfileEditor;

