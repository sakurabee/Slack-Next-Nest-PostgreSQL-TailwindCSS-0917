"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PROFILE_MIN_W = 360;
const KEY_PROFILE = "slackClone.profileWidth";

function clamp(n: number, min: number, max: number) {
    return Math.min(max, Math.max(min, n));
}

export function useProfileResize() {
    const [profileW, setProfileW] = useState(PROFILE_MIN_W);
    const chatAreaRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const saved = Number(localStorage.getItem(KEY_PROFILE));
        if (!Number.isNaN(saved) && saved >= PROFILE_MIN_W) setProfileW(saved);
    }, []);

    const onProfileHandleDrag = useCallback((e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        let lastX = e.clientX;
        const onMove = (ev: MouseEvent) => {
            const dx = ev.clientX - lastX;
            lastX = ev.clientX;
            setProfileW((w) => {
                const chatAreaWidth = chatAreaRef.current?.offsetWidth ?? 800;
                const maxW = Math.floor(chatAreaWidth * 0.5);
                const next = clamp(w - dx, PROFILE_MIN_W, maxW);
                localStorage.setItem(KEY_PROFILE, String(Math.round(next)));
                return next;
            });
        };
        const onUp = () => { window.removeEventListener("mousemove", onMove); window.removeEventListener("mouseup", onUp); };
        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
    }, []);

    return { profileW, chatAreaRef, onProfileHandleDrag };
}
