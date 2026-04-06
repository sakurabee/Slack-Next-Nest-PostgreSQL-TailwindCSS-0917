"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function useRouteGuard() {
    const router = useRouter();
    useEffect(() => {
        const registrationToken = localStorage.getItem("slack.com-!@#$%^&*()");
        if (!registrationToken) { router.replace("/auth/register"); return; }
        const accessToken = localStorage.getItem("accessToken");
        if (!accessToken) { router.replace("/auth"); return; }
    }, [router]);
}
