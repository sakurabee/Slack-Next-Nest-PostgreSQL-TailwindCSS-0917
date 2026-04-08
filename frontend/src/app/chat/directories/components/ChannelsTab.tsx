"use client";

import { useRouter } from "next/navigation";
import { chatPath } from "@/lib/channelSlug";
import { useState } from "react";

type ChannelInfo = { id: number; displayName: string; members?: any[]; isDM: boolean; is_private: boolean };

export function ChannelsTab({ channels }: { channels: ChannelInfo[] }) {
    const router = useRouter();
    const [search, setSearch] = useState("");
    const [bannerDismissed, setBannerDismissed] = useState(false);
    const filtered = channels.filter((c) => c.displayName.toLowerCase().includes(search.toLowerCase()));

    return (
        <div >
            <div className="flex items-center gap-3 p-4 px-[15%]">
                <div className=" flex-1 flex items-center gap-2 border border-gray-300 rounded-mdpx-3 py-2 bg-whitebg-white transition-all duration-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/30 shadow-sm focus-within:shadow-md">
                    <img src="/images/chats/search.svg" alt="" className="w-5 h-5 text-gray-300" />
                    <input type="text" placeholder="Search for channels" value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 outline-none text-[14px] text-[#1d1c1d] placeholder-gray-400 bg-transparent" />
                </div>
                <button className="px-4 py-1.5 bg-white border border-gray-300 rounded-md text-[16px] font-bold text-[#1d1c1d] hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap">Create Channel</button>
            </div>
            {!bannerDismissed && (
                <div className="px-[15%] relative bg-[#b9e1ff94] p-15 mb-4 flex items-start justify-between">
                    <button onClick={() => setBannerDismissed(true)} className="absolute top-5 right-7 text-gray-500 hover:text-gray-800 font-bold cursor-pointer">✕</button>
                    <div>
                        <h2 className="text-[22px] font-bold text-[#1d1c1d] mb-1">Organize your team's conversations</h2>
                        <p className="text-[14px] text-gray-600 mb-3">Channels are spaces for gathering all the right people, messages, files and tools.</p>
                        <button className="px-4 py-1.5 border border-gray-400 rounded-md text-[16px] bg-white font-bold text-[#1d1c1d] hover:bg-white/60 transition-colors cursor-pointer">Create a channel</button>
                    </div>
                </div>
            )}
            <div className="px-[15%]">

                <div className=" bg-white border mx-4 border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
                    {filtered.length === 0 ? (
                        <div className="px-4 py-6 text-sm text-gray-400 text-center">No channels found.</div>
                    ) : (
                        filtered.map((ch) => {
                            const memberCount = (ch.members ?? []).length;
                            return (
                                <div key={ch.id} className="px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors" onClick={() => router.push(chatPath(ch.id, false))}>
                                    <div className="flex items-center gap-1 mb-0.5">
                                        <span className="text-[16px] font-semibold text-[#1d1c1d]"># {ch.displayName}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-[13px] text-gray-500">
                                        <span className="text-emerald-600 font-medium">✓ Joined</span>
                                        <span>·</span>
                                        <span>{memberCount} {memberCount === 1 ? "member" : "members"}</span>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </div>
        </div>
    );
}
