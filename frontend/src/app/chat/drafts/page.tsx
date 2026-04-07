"use client";

import { useEffect, useState, useCallback } from "react";
import { api } from "@/services/api";
import { useChannel } from "@/hooks/useChannel";
import { useRouter } from "next/navigation";
import { chatPath } from "@/lib/channelSlug";
import { SentTab } from "./components/SentTab";

type SentMessage = { id: number; channel_id: number; channel_name: string; is_dm: boolean; content: string; sender_id: number; sender_name: string; sender_avatar: string | null; created_at: string };
type Tab = "drafts" | "scheduled" | "sent";

export default function DraftsPage() {
    const [tab, setTab] = useState<Tab>("drafts");
    const [sentMessages, setSentMessages] = useState<SentMessage[]>([]);
    const [sentLoading, setSentLoading] = useState(false);
    const [bannerDismissed, setBannerDismissed] = useState(false);
    const { setCurrentChannel } = useChannel();
    const router = useRouter();

    const fetchSent = useCallback(() => {
        setSentLoading(true);
        const wsId = typeof window !== "undefined" ? localStorage.getItem("currentWorkspaceId") : null;
        api.get<{ ok: boolean; items: SentMessage[] }>(wsId ? `/messages/sent?workspace_id=${wsId}` : "/messages/sent")
            .then((res) => { if (res?.ok) setSentMessages(res.items ?? []); })
            .catch(console.error).finally(() => setSentLoading(false));
    }, []);

    useEffect(() => { if (tab === "sent") fetchSent(); }, [tab, fetchSent]);

    const handleOpenChannel = (channelId: number) => { setCurrentChannel(channelId); router.push(chatPath(channelId, false)); };

    return (
        <div className="h-full overflow-y-auto bg-white">
            <div className="px-5 pt-3 pb-0 border-b border-gray-200">
                <h1 className="text-[18px] font-bold text-[#1d1c1d] mb-3">Drafts &amp; sent</h1>
                <div className="flex gap-3">
                    {(["drafts", "scheduled", "sent"] as Tab[]).map((t) => (
                        <button key={t} onClick={() => setTab(t)} className={`px-4 pt-2 text-[15px] font-medium capitalize border-b-2 transition-colors cursor-pointer ${tab === t ? "border-[#611f69] text-[#1d1c1d]" : "border-transparent text-gray-500 hover:text-[#1d1c1d]"}`}>
                            {t.charAt(0).toUpperCase() + t.slice(1)}
                        </button>
                    ))}
                </div>
            </div>
            <div className="px-6 py-5 space-y-5">
                {!bannerDismissed && (
                    <div className="relative rounded-xl bg-[#f7d59e31] px-5 py-9 flex items-center justify-between overflow-hidden shadow">
                        <button onClick={() => setBannerDismissed(true)} className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-lg leading-none cursor-pointer" aria-label="Dismiss">✕</button>
                        <div className="max-w-[75%]">
                            <h2 className="text-[18px] font-extrabold text-[#1d1c1d]">All your outgoing messages</h2>
                            <p className="text-[16px] text-gray-800">Everything you send, draft, and schedule can now be found here.</p>
                        </div>
                        <div className="w-[100px] h-[70px] shrink-0 flex items-center justify-center mr-5 text-5xl select-none">
                            <img src="/images/chats/invitition.png" alt="" />
                        </div>
                    </div>
                )}
                {tab === "drafts" && (
                    <div className="flex flex-col items-center justify-center h-full gap-4 mt-30">
                        <img src="/images/chats/pencil.svg" alt="" className="w-55 h-25" />
                        <h2 className="text-[20px] font-bold text-[#1d1c1d]">Draft messages to send when you're ready</h2>
                        <p className="text-[16px] text-gray-500 text-center max-w-sm">Start typing a message anywhere, then find it here. Re-read, revise, and send whenever you'd like.</p>
                        <button className="mt-2 px-4 py-2 border border-gray-300 rounded-md text-[16px] font-medium text-[#1d1c1d] hover:bg-gray-100 transition-colors cursor-pointer">New Message</button>
                    </div>
                )}
                {tab === "scheduled" && (
                    <div className="flex flex-col items-center justify-center py-16 gap-4 mt-20">
                        <img src="/images/chats/clock.png" alt="" className="w-25 h-25" />
                        <h2 className="text-[20px] font-bold text-[#1d1c1d]">Write now, send later</h2>
                        <p className="text-[16px] text-gray-500 text-center max-w-sm">Schedule messages to be sent at a later time, or another day altogether.</p>
                        <button className="mt-2 px-3 py-1 border border-gray-300 rounded-md text-[16px] font-medium text-[#1d1c1d] hover:bg-gray-100 transition-colors cursor-pointer hover:shadow-2xl">Start New Message</button>
                    </div>
                )}
                {tab === "sent" && <SentTab messages={sentMessages} loading={sentLoading} onOpen={handleOpenChannel} />}
            </div>
        </div>
    );
}
