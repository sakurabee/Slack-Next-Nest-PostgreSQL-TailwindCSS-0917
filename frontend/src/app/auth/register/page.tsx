"use client";

import React from "react";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaFacebook, FaSearch, FaGithub, FaGoogle } from "react-icons/fa";
import { WiCloudDown } from "react-icons/wi";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { api } from "@/services/api";
import { IoChevronDown } from "react-icons/io5";
import { FaGlobe } from "react-icons/fa6";

// Validation schema
const schema = z.object({
    name: z.string().min(1, "Must have username"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    confirm: z.string(),
    avatar: z.any().optional(),
}).refine((data) => data.password === data.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
});

const Register = () => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
    });

    const router = useRouter();

    type RegisterFormData = z.infer<typeof schema>;

    const onSubmit = async (data: RegisterFormData) => {
        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("email", data.email);
        formData.append("password", data.password);
        formData.append("confirm", data.confirm);

        const avatarAny = data.avatar as unknown;
        const file =
            avatarAny instanceof File
                ? avatarAny
                : (avatarAny as FileList | undefined)?.[0];

        if (file) {
            formData.append("avatar", file);
        }

        let json: any;
        try {
            json = await api.post("/auth", formData);
        } catch (err) {
            console.error("Registration failed:", err);
            return;
        }

        if (json.accessToken) {
            localStorage.setItem("accessToken", json.accessToken);
        }
        if (json.user) {
            localStorage.setItem("user", JSON.stringify(json.user));
        }

        if (!json.accessToken || !json.user) {
            console.error("Registration response missing token/user:", json);
            return;
        }

        router.push("/auth/login");
    };

    return (
        <div className="h-screen w-full flex items-center justify-center bg-white">
            <div className="w-full h-full max-w-[600px] px-6">

                {/* Header */}
                <div className="text-center mb-8">
                    <img
                        src="/auth/slack_rgb.png"
                        className="mx-auto cursor-pointer mt-10 mb-6 h-10"
                        alt="slack_rgb"
                    />
                    <h1 className="text-[48px] font-bold text-gray-900">
                        First, enter your email
                    </h1>
                    <p className="text-[#454257] mt-2 text-sm">
                        We’ll help you create your workspace
                    </p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-4 flex flex-col mx-25 items-center"
                >
                    {/* Email */}
                    <input
                        type="email"
                        placeholder="name@work-email.com"
                        {...register("email")}
                        className="w-full text-sm h-[40px] p-[12px] rounded-[12px] border border-[#B4B4B5] focus:outline-none focus:ring-3 focus:ring-[#1164ff5e] cursor-text"
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm">{errors.email.message}</p>
                    )}

                    {/* Name */}
                    <input
                        type="text"
                        placeholder="full name"
                        {...register("name")}
                        className="w-full text-sm h-[40px] p-[12px] rounded-[12px] border border-[#B4B4B5] focus:outline-none focus:ring-3 focus:ring-[#1164ff5e] cursor-text"
                    />
                    {errors.name && (
                        <p className="text-red-500 text-sm">{errors.name.message}</p>
                    )}

                    {/* Password */}
                    <input
                        type="password"
                        placeholder="password"
                        {...register("password")}
                        className="w-full text-sm h-[40px] p-[12px] rounded-[12px] border border-[#B4B4B5] focus:outline-none focus:ring-3 focus:ring-[#1164ff5e] cursor-text"
                    />
                    {errors.password && (
                        <p className="text-red-500 text-sm">
                            {errors.password.message}
                        </p>
                    )}

                    {/* Confirm */}
                    <input
                        type="password"
                        placeholder="confirm password"
                        {...register("confirm")}
                        className="w-full text-sm h-[40px] p-[12px] rounded-[12px] border border-[#B4B4B5] focus:outline-none focus:ring-3 focus:ring-[#1164ff5e] cursor-text"
                    />
                    {errors.confirm && (
                        <p className="text-red-500 text-sm">
                            {errors.confirm.message}
                        </p>
                    )}

                    {/* Submit */}
                    <button
                        type="submit"
                        className="w-full h-[40px] bg-[#611F69] text-white font-semibold rounded-[12px] hover:bg-[#4a154b] transition cursor-pointer"
                    >
                        Sign Up
                    </button>
                </form>

                {/* Divider */}
                <div className="flex items-center gap-9 my-9">
                    <div className="flex-1 h-px bg-gray-300" />
                    <span className="text-sm text-[#1D1C1D]">
                        OR CONTINUE WITH
                    </span>
                    <div className="flex-1 h-px bg-gray-300" />
                </div>

                {/* Social */}
                <div className="flex mx-25 gap-3">
                    <button className="flex-1 border rounded-md h-11 flex items-center justify-center gap-2 hover:bg-gray-100 cursor-pointer">
                        <img src="/auth/Google.svg" className="h-5 w-5" />
                        Google
                    </button>

                    <button className="flex-1 border rounded-md h-11 flex items-center justify-center gap-2 hover:bg-gray-100 cursor-pointer">
                        <img src="/auth/Apple.svg" className="h-5 w-5" />
                        Apple
                    </button>
                </div>

                {/* Footer */}
                <div className="text-center mt-4 flex flex-col justify-between h-30 text-gray-500 pb-6">
                    <p className="text-[18px] text-gray-900 mt-6">
                        Already using Slack?{" "}
                        <Link
                            href="/auth/login"
                            className="text-blue-600 hover:underline cursor-pointer"
                        >
                            Sign in to an existing workspace
                        </Link>
                    </p>

                    <div className="flex justify-center gap-6 items-center">
                        <span className="cursor-pointer hover:underline">
                            Privacy & Terms
                        </span>

                        <span className="cursor-pointer hover:underline">
                            Contact Us
                        </span>

                        <span className="cursor-pointer hover:underline flex items-center gap-1">
                            <FaGlobe className="text-[14px]" />
                            Change region
                            <IoChevronDown className="text-[14px]" />
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;