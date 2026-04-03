"use client";

import { useState } from "react";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { api } from "@/services/api";
import { chatPath } from "@/lib/channelSlug";
import { GoGlobe } from "react-icons/go";
import { GoChevronDown } from "react-icons/go";
import { CiCircleAlert } from "react-icons/ci";
import { IoIosCheckmarkCircle } from "react-icons/io";

//  Validation schema
const schema = z.object({
    email: z.string().email("This is required — you’ll need to enter an email."),
    password: z.string().min(8, "This is required - password must be at least 8 characters"),
});

const Login = () => {
    //  Hook
    const {
        register,
        handleSubmit,
        formState: { isValid, errors },
        watch
    } = useForm({
        resolver: zodResolver(schema),
        mode: 'onChange',
    });

    const changedEmail = watch("email");
    const changedPassword = watch("password");
    const [isSubmitted, setIsSubmitted] = useState(false);

    const router = useRouter();

    //  Submit handler
    type LoginFormData = z.infer<typeof schema>;

    const onSubmit = async (data: LoginFormData) => {

        try {
            const json: any = await api.post("/users/login", data);
            // setIsSubmitted(true);
            if (!json.accessToken || !json.user) {
                console.error("Login response missing token/user:", json);
                return;
            }

            localStorage.setItem("accessToken", json.accessToken);
            localStorage.setItem("user", JSON.stringify(json.user));
            // Store email + domain marker for workspace lookup
            localStorage.setItem("userEmail", json.user.email);
            localStorage.setItem("slack-daik.com", "true");
            // Registration marker for route guards
            localStorage.setItem("slack.com-!@#$%^&*()", "registered");

            // If a workspace was selected before login, redirect to its first channel
            const pendingWorkspace = localStorage.getItem("pendingWorkspaceId");
            if (pendingWorkspace) {
                localStorage.setItem("currentWorkspaceId", pendingWorkspace);
                localStorage.removeItem("pendingWorkspaceId");
                // Fetch the first channel of this workspace
                try {
                    const res = await fetch(
                        `${process.env.NEXT_PUBLIC_API_URL ?? "http://192.168.137.118:5000/api"}/workspaces/${pendingWorkspace}/channels`,
                        { headers: { Authorization: `Bearer ${json.accessToken}` } }
                    );
                    const data = await res.json();
                    const firstChannel = data?.channels?.[0];
                    if (firstChannel?.id) {
                        router.push(chatPath(firstChannel.id, false));
                        return;
                    }
                } catch { }
                router.push(chatPath(Number(pendingWorkspace), false));
            } else {
                // No pending workspace — go to auth page to pick a workspace
                router.push("/auth");
            }
        } catch (err: any) {
            const status = err?.response?.status;
            if (status === 404) {
                // Email not found -> go back to registration page.
                router.push("/auth/register");
                return;
            }
            console.error("Login failed:", err);
        }
    };

    return (
        <div className="h-screen w-full flex-row  justify-items-center bg-white font-sl ">
            {/* Container */}
            <div className="flex flex-col items-center  maxw-[640px]">

                {/* Header */}
                <div className="w-full flex-row  justify-items-center py-10">
                    <img
                        src="/auth/slack_rgb.png"
                        className="h-10"
                    />
                </div>
                <div className="text-center pb-5">
                    <h1 className="text-4xl font-bold text-gray-900">
                        Enter your email and password
                    </h1>
                    <p className="text-[#1d1c1d] text-lg py-5">
                        We suggest using the email address you use at work.
                    </p>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-col justify-center items-center"
                >

                    {/* Email */}
                    <div className={`relative ${isSubmitted && errors.email ? "pb-0" : "pb-5"}`}>
                        <input
                            type="email"
                            placeholder="name@work-email.com"
                            {...register("email")}
                            autoFocus={true}
                            className={`border border-solid m-0 rounded-xl w-100 h-11 border-[#b4b4b5] p-3 focus:outline-4 focus:border-[#1264a3]  focus:outline-[#b7d0e3]`}
                        />
                        {/* check mark */}
                        {changedEmail && !errors.email && <IoIosCheckmarkCircle className="absolute after:block text-[25px] text-[#1264a3] top-2.5 right-3" />}
                        {/* email error message */}
                        {isSubmitted && errors.email && (
                            <p className="text-[#c01343] text-[15px] flex flex-row items-center my-3">
                                <CiCircleAlert className="mr-1" />{errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Password */}
                    <div className={`${isSubmitted && errors.password ? "pb-0" : "pb-5"} relative`}>
                        <input
                            type="password"
                            placeholder="Password"
                            {...register("password")}
                            className=" border border-solid m-0 rounded-xl w-100 h-11 border-[#b4b4b5] p-3 focus:outline-4 focus:border-[#1264a3]  focus:outline-[#b7d0e3]"
                        />
                        {/* check mark */}
                        {changedPassword && !errors.password && <IoIosCheckmarkCircle className="absolute text-[25px] text-[#1264a3] top-2.5 right-3" />}
                        {/* password error message  */}
                        {isSubmitted && errors.password && (
                            <p className="text-[#c01343] flex flex-row items-center text-[15px] my-3">
                                <CiCircleAlert className="mr-1" />{errors.password.message}
                            </p>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        className={`w-100  h-11  text-[16px] opacity-100 rounded-[12px] hover:opacity-90 hover:cursor-pointer transition active:outline-4 active:border-2 active:border-[#1264a3]  active:outline-[#b7d0e3] ${isSubmitted && !isValid ? "bg-[#eaeaea] text-[#454447]" : "bg-[#611F69] opacity-100 text-[#ffffff]"}  active:text-[18px]`}
                        onClick={() => setIsSubmitted(true)}
                    >
                        Sign In
                    </button>

                </form>

                {/* Divider */}
                <div className="flex flex-row justify-center items-center gap-3 my-6">
                    <div className="w-29 h-px bg-gray-300" />
                    <span className="text-sm text-[#1D1C1D]">
                        OR CONTINUE WITH
                    </span>
                    <div className="w-29 h-px bg-gray-300" />
                </div>

                {/* Social buttons */}
                <div className="flex justify-center gap-3 py-6">

                    {/* Google button */}
                    <button className="flex flex-row justify-center items-center w-49 h-11 bg-white border-2 border-[rgba(94,93,96,0.45)] rounded-[8px] text-4.5 font-[700] text-[#1d1c1d] text-center active:outline-4 active:border-[#1264a3]  active:outline-[#b7d0e3] hover:cursor-pointer hover:shadow-[0_1px_4px_rgba(0,0,0,0.3)]">
                        <img src="/auth/Google.svg" className="h-5 w-5" alt="Google" /> Google
                    </button>

                    {/* Apple button */}
                    <button className="flex flex-row justify-center items-center w-49 h-11 bg-white border-2 border-[rgba(94,93,96,0.45)] rounded-[8px] text-4.5 font-[700] text-[#1d1c1d] text-center active:outline-4 active:border-[#1264a3]  active:outline-[#b7d0e3] hover:cursor-pointer hover:shadow-[0_1px_4px_rgba(0,0,0,0.3)]">
                        <img src="/auth/Apple.svg" className="h-4 w-4 mb-1" alt="Google" /> <span className="ml-1">Apple</span>
                    </button>

                </div>

                {/* Footer */}
                <div className=" text-center text-[15px] w-100 text-[#1d1c1d] ">
                    By continuing, you’re agreeing to our
                    <a target="_blank" className="boder-[#1d1c1d] border-dotted border-b" href="/main-services-agreement" rel="noopener noreferrer">Main Services Agreement</a>,
                    <a target="_blank" className="boder-[#1d1c1d] border-dotted border-b" href="/terms-of-service/user" rel="noopener noreferrer">User Terms of Service</a>, and
                    <a target="_blank" className="boder-[#1d1c1d] border-dotted border-b" href="/slack-supplemental-terms" rel="noopener noreferrer">Slack Supplemental Terms</a>. Additional disclosures are available in our
                    <a target="_blank" className="boder-[#1d1c1d] border-dotted border-b" href="/privacy-policy" rel="noopener noreferrer">Privacy Policy</a> and <a target="_blank" className="boder-[#1d1c1d] border-dotted border-b" href="/cookie-policy" rel="noopener noreferrer">Cookie Policy</a>.
                </div>

                <p className="text-center  text-4.5 text-[#1d1c1d] mt-6">
                    If you forgot Sign Up, {" "}
                    <Link
                        href="/auth/register"
                        className="text-[#1264a3] hover:underline"
                    >
                        Go to Sign Up Page
                    </Link>
                </p>
                <div className="w-100 flex flex-row justify-center py-8 gap-3">
                    <a target="_blank" className="text-[15px] text-[#696969] decoration-0 hover:underline active:outline-4 border-0 rounded-[8px] active:border-[#1264a3] active:border active:outline-[#b7d0e3] hover:cursor-pointer " data-qa="unstyled-button" href="/legal" rel="noopener noreferrer">Privacy &amp; Terms</a>
                    <a target="_blank" className="text-[15px] text-[#696969] decoration-0 hover:underline active:outline-4 border-0 rounded-[8px] active:border-[#1264a3] active:border active:outline-[#b7d0e3] hover:cursor-pointer " data-qa="unstyled-button" href="/help/requests/new" rel="noopener noreferrer">Contact Us</a>
                    <a target="_blank" className="flex flex-row items-center text-[15px] text-[#696969] decoration-0 hover:underline active:outline-4 border-0 rounded-[8px] active:border-[#1264a3] active:border active:outline-[#b7d0e3] hover:cursor-pointer " data-qa="unstyled-button" href="#" rel="noopener noreferrer"><GoGlobe /> <span className="px-1"> Change region </span> <GoChevronDown /></a><span data-sk="popover-trigger"></span>
                </div>
            </div>
        </div>
    );
};


export default Login;
