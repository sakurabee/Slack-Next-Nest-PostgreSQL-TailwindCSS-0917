"use client";

import { resolveMediaUrl } from "@/lib/utils";

type WorkspaceUser = { id: number; name: string; display_name?: string | null; avatar?: string | null; status?: string | null; email: string; title?: string | null };

function statusDotClass(status?: string | null) {
    switch (status) {
        case "away": return "bg-amber-400";
        case "busy": return "bg-red-500";
        case "offline": return "bg-gray-400";
        default: return "bg-emerald-500";
    }
}

type Props = { users: WorkspaceUser[]; loading: boolean; selfId: number | null; search: string; setSearch: (v: string) => void; onClickSelf: () => void };

export function PeopleTab({ users, loading, selfId, search, setSearch, onClickSelf }: Props) {
    const filtered = users.filter((u) => {
        const q = search.toLowerCase();
        return (u.display_name ?? u.name).toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
    });

    return (
        <div className="px-4 py-4 px-[15%]">
            <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 bg-whitebg-white transition-all duration-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-500/30 shadow-sm focus-within:shadow-md">
                    <img src="/images/chats/search.svg" alt="" className="w-5 h-5 text-gray-900" />
                    <input type="text" placeholder="Search for people" value={search} onChange={(e) => setSearch(e.target.value)} className="flex-1 outline-none text-[14px] text-[#1d1c1d] placeholder-gray-400 bg-transparent focus:border-blue-500/30" />
                </div>
                <button className="px-4 py-1 border border-gray-300 rounded-lg text-[16px] font-bold font-sans text-[#1d1c1d] hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap">Invite People</button>
            </div>
            {loading ? (
                <div className="text-sm text-gray-400 py-8 text-center">Loading…</div>
            ) : (
                <div className="grid grid-cols-5 gap-3">
                    {filtered.map((u) => {
                        const avatarSrc = resolveMediaUrl(u.avatar) ?? "/sidebar/init-avatar.png";
                        const label = u.display_name || u.name;
                        const isSelf = u.id === selfId;
                        return (
                            <div key={u.id} className="group relative bg-white border border-gray-200 rounded-xl overflow-hidden cursor-pointer hover:shadow-md transition-shadow" onClick={() => { if (isSelf) onClickSelf(); }}>
                                <div className="h-[170px] bg-gray-100 overflow-hidden relative">
                                    <img src={avatarSrc} alt={label} className="w-full h-full object-cover" />
                                    {isSelf && <button className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 bg-white/90 rounded-md text-[12px] cursor-pointer font-medium text-[#1d1c1d] shadow hover:bg-white transition-colors">✏️ Edit</button>}
                                </div>
                                <div className="px-3 py-5">
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-[14px] font-semibold text-[#1d1c1d] truncate">{label}</span>
                                        <span className={`w-2 h-2 rounded-full shrink-0 ${statusDotClass(u.status)}`} />
                                    </div>
                                    {isSelf && <p className="text-[12px] text-gray-400 mt-0.5">That's you!</p>}
                                    {!isSelf && u.title && <p className="text-[12px] text-gray-500 mt-0.5 truncate">{u.title}</p>}
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
