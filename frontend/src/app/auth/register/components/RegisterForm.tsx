"use client";

import { UseFormRegister, FieldErrors } from "react-hook-form";
import Link from "next/link";

type FormFields = { name: string; email: string; password: string; confirm: string; avatar?: any };

type Props = {
    register: UseFormRegister<FormFields>;
    errors: FieldErrors<FormFields>;
    serverError: string | null;
    isSubmitting: boolean;
    onSubmit: (e: React.FormEvent) => void;
};

export function RegisterForm({ register, errors, serverError, isSubmitting, onSubmit }: Props) {
    return (
        <form onSubmit={onSubmit} className="space-y-4 flex flex-col mx-25 items-center">
            {serverError && (
                <div className="w-full bg-red-50 border border-red-300 text-red-700 text-sm rounded-lg px-4 py-3">
                    {serverError}
                    {serverError.includes("already registered") && <span> <Link href="/auth/login" className="underline font-semibold">Sign in here</Link></span>}
                </div>
            )}
            <input type="email" placeholder="name@work-email.com" {...register("email")} className="w-full text-sm h-[40px] p-[12px] rounded-[12px] border border-[#B4B4B5] focus:outline-none focus:ring-3 focus:ring-[#1164ff5e] cursor-text" />
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
            <input type="text" placeholder="full name" {...register("name")} className="w-full text-sm h-[40px] p-[12px] rounded-[12px] border border-[#B4B4B5] focus:outline-none focus:ring-3 focus:ring-[#1164ff5e] cursor-text" />
            {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
            <input type="password" placeholder="password" {...register("password")} className="w-full text-sm h-[40px] p-[12px] rounded-[12px] border border-[#B4B4B5] focus:outline-none focus:ring-3 focus:ring-[#1164ff5e] cursor-text" />
            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
            <input type="password" placeholder="confirm password" {...register("confirm")} className="w-full text-sm h-[40px] p-[12px] rounded-[12px] border border-[#B4B4B5] focus:outline-none focus:ring-3 focus:ring-[#1164ff5e] cursor-text" />
            {errors.confirm && <p className="text-red-500 text-sm">{errors.confirm.message}</p>}
            <button type="submit" disabled={isSubmitting} className="w-full h-[40px] bg-[#611F69] text-white font-semibold rounded-[12px] hover:bg-[#4a154b] transition cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed">
                {isSubmitting ? "Signing up…" : "Sign Up"}
            </button>
        </form>
    );
}
