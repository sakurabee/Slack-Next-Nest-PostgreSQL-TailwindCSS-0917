"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { usePanel } from "@/providers/panelProvider";
import { useMessage } from "@/hooks/useMessage";

type SidebarItem = { type: "item"; src: string; label: string } | { type: "divider" };

const items: SidebarItem[] = [
    { type: "item", src: "/faMsgThread.svg", label: "Thread" },
    { type: "item", src: "/faHeadphones.svg", label: "Huddle" },
    { type: "item", src: "/faSent.svg", label: "Drafts & sent" },
    { type: "item", src: "/faDirectories.svg", label: "Directories" },
    { type: "divider" },
    { type: "item", src: "/faStarred.svg", label: "Starred" },
];

const routeMap: Record<string, string> = {
    "Thread": "/chat/threads",
    "Huddle": "/chat/huddles",
    "Drafts & sent": "/chat/drafts",
    "Directories": "/chat/directories",
};

export function SidebarNavItems() {
    const router = useRouter();
    const { closePanel } = usePanel();
    const { closeThread } = useMessage();

    return (
        <section className="header mb-3">
            {items.map((item, index) => (
                <div key={index}>
                    {item.type === "divider" ? (
                        <div className="my-3 border-b border-white/50" />
                    ) : (
                        <div className="v-center cursor-pointer h-7 font-bold  hover:bg-[#5e3660] hover:rounded-md hover:text-gray-300 px-1" onClick={() => { const route = routeMap[item.label]; if (route) { closePanel(); closeThread(); router.push(route); } }}>
                            <Image width={8} height={8} className="fa-size mr-2 rounded-sm" src={item.src} alt={item.label} />
                            <span>{item.label}</span>
                        </div>
                    )}
                </div>
            ))}
        </section>
    );
}
