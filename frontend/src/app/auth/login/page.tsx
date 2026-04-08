"use client";

import { useState, useEffect } from "react";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/services/api";
import { chatPath } from "@/lib/channelSlug";
import { CiCircleAlert } from "react-icons/ci";
import { IoIosCheckmarkCircle } from "react-icons/io";
import { AuthFooter } from "./components/AuthFooter";
import { SocialButtons } from "./components/SocialButtons";
import { useRouteLoading } from "@/providers/routeLoadingProvider";

const schema = z.object({
    email: z.string().email("This is required — you'll need to enter an email."),
    password: z.string().min(8, "This is required - password must be at least 8 characters"),
});

type LoginFormData = z.infer<typeof schema>;

const Login = () => {
    const { register, handleSubmit, formState: { isValid, errors }, watch } = useForm({ resolver: zodResolver(schema), mode: "onChange" });
    const changedEmail = watch("email");
    const changedPassword = watch("password");
    const [isSubmitted, setIsSubmitted] = useState(false);
    const router = useRouter();
    const { startLoading } = useRouteLoading();
    const { stopLoading } = useRouteLoading();
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem("accessToken");
        const pendingWorkspace = localStorage.getItem("pendingWorkspaceId");

        if (token) {
            startLoading();

            if (pendingWorkspace) {
                localStorage.setItem("currentWorkspaceId", pendingWorkspace);
                localStorage.removeItem("pendingWorkspaceId");

                api.get(`/workspaces/${pendingWorkspace}/channels`)
                    .then((data: any) => {
                        const firstChannel = data?.channels?.[0];
                        router.replace(
                            firstChannel?.id
                                ? chatPath(firstChannel.id, false)
                                : "/auth"
                        );
                    })
                    .catch(() => router.replace("/auth"));
            } else {
                router.replace("/auth");
            }
        }
    }, []);

    useEffect(() => {
        setIsReady(true);
    }, []);

    if (!isReady) return null;

    const onSubmit = async (data: LoginFormData) => {
        startLoading();

        try {
            const json: any = await api.post("/users/login", data);

            if (!json.accessToken || !json.user) {
                stopLoading();
                return;
            }

            localStorage.setItem("accessToken", json.accessToken);
            localStorage.setItem("user", JSON.stringify(json.user));
            localStorage.setItem("userEmail", json.user.email);

            const pendingWorkspace = localStorage.getItem("pendingWorkspaceId");

            if (pendingWorkspace) {
                localStorage.setItem("currentWorkspaceId", pendingWorkspace);
                localStorage.removeItem("pendingWorkspaceId");

                const res = await api.get(`/workspaces/${pendingWorkspace}/channels`);
                const firstChannel = res?.channels?.[0];

                router.push(
                    firstChannel?.id
                        ? chatPath(firstChannel.id, false)
                        : "/auth"
                );
            } else {
                router.push("/auth");
            }

        } catch (err: any) {
            stopLoading(); // ✅ only on error

            if (err?.response?.status === 404) {
                router.push("/auth/register");
                return;
            }
        }
    };

    return (
        <div className="h-screen w-full flex-row justify-items-center bg-white font-sl">
            <div className="flex flex-col items-center maxw-[640px]">
                <div className="w-full flex-row justify-items-center py-10">
                    <img src="/auth/slack_rgb.png" className="h-10" alt="Slack" />
                </div>
                <div className="text-center pb-5">
                    <h1 className="text-4xl font-bold text-gray-900">Enter your email and password</h1>
                    <p className="text-[#1d1c1d] text-lg py-5">We suggest using the email address you use at work.</p>
                </div>
                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col justify-center items-center">
                    <div className={`relative ${isSubmitted && errors.email ? "pb-0" : "pb-5"}`}>
                        <input type="email" placeholder="name@work-email.com" {...register("email")} autoFocus className="border border-solid m-0 rounded-xl w-100 h-11 border-[#b4b4b5] p-3 focus:outline-4 focus:border-[#1264a3] focus:outline-[#b7d0e3]" />
                        {changedEmail && !errors.email && <IoIosCheckmarkCircle className="absolute text-[25px] text-[#1264a3] top-2.5 right-3" />}
                        {isSubmitted && errors.email && <p className="text-[#c01343] text-[15px] flex flex-row items-center my-3"><CiCircleAlert className="mr-1" />{errors.email.message}</p>}
                    </div>
                    <div className={`${isSubmitted && errors.password ? "pb-0" : "pb-5"} relative`}>
                        <input type="password" placeholder="Password" {...register("password")} className="border border-solid m-0 rounded-xl w-100 h-11 border-[#b4b4b5] p-3 focus:outline-4 focus:border-[#1264a3] focus:outline-[#b7d0e3]" />
                        {changedPassword && !errors.password && <IoIosCheckmarkCircle className="absolute text-[25px] text-[#1264a3] top-2.5 right-3" />}
                        {isSubmitted && errors.password && <p className="text-[#c01343] flex flex-row items-center text-[15px] my-3"><CiCircleAlert className="mr-1" />{errors.password.message}</p>}
                    </div>
                    <button type="submit" className={`w-100 h-11 text-[18px] opacity-100 font-bold rounded-xl hover:opacity-90 hover:cursor-pointer transition ${isSubmitted && !isValid ? "bg-[#eaeaea] text-[#454447]" : "bg-[#4A154B] text-[#ffffff]"}`} onClick={() => setIsSubmitted(true)}>
                        Sign In
                    </button>
                </form>
                <div className="flex flex-row justify-center items-center gap-3 my-6">
                    <div className="w-29 h-px bg-gray-300" />
                    <span className="text-sm text-[#1D1C1D]">OR CONTINUE WITH</span>
                    <div className="w-29 h-px bg-gray-300" />
                </div>
                <SocialButtons />
                <AuthFooter />
                <p className="text-center text-4.5 text-[#1d1c1d] mt-6">
                    If you forgot Sign Up, <Link href="/auth/register" className="text-[#1264a3] hover:underline">Go to Sign Up Page</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
