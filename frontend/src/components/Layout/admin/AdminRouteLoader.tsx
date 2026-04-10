'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export default function AdminRouteLoader() {
    const pathname = usePathname();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Show spinner immediately on route change
        setVisible(true);
        // Hide after a short tick — enough for the new page to start rendering
        const t = setTimeout(() => setVisible(false), 400);
        return () => clearTimeout(t);
    }, [pathname]);

    if (!visible) return null;

    return (
        <div className="fixed inset-0 z-9999 flex items-center justify-center bg-white/60 backdrop-blur-[1px]">
            <div className="flex flex-col items-center gap-3">
                {/* Slack-purple spinner */}
                <div className="w-10 h-10 rounded-full border-[3px] border-[#4a154b]/20 border-t-[#4a154b] animate-spin" />
                <span className="text-[13px] text-gray-500 font-medium">Loading…</span>
            </div>
        </div>
    );
}
