"use client";

import { resolveMediaUrl } from "@/lib/utils";

type Member = { id: number; name: string; display_name?: string | null; avatar?: string | null; status?: string; email?: string };
type Peer = { id: number; name: string; display_name?: string | null; avatar?: string | null; status?: string };

const statusDot: Record<string, string> = { online: "bg-emerald-500", away: "bg-amber-400", busy: "bg-red-500", offline: "bg-gray-400" };

type Props = {
    members: Member[]; membersLoading: boolean; memberSearch: string; setMemberSearch: (v: string) => void;
    isManager: boolean; selfId: number | null; creatorId?: number;
    showAddPeople: boolean; setShowAddPeople: (v: boolean) => void;
    addQuery: string; setAddQuery: (v: string) => void;
    addablePeers: Peer[]; addLoading: boolean; removeLoadingId: number | null;
    onAddMember: (id: number) => void; onRemoveMember: (id: number) => void;
};

export function MembersTab({ members, membersLoading, memberSearch, setMemberSearch, isManager, selfId, creatorId, showAddPeople, setShowAddPeople, addQuery, setAddQuery, addablePeers, addLoading, removeLoadingId, onAddMember, onRemoveMember }: Props) {
    const filtered = members.filter((m) => { const q = memberSearch.toLowerCase(); return (m.display_name ?? m.name).toLowerCase().includes(q) || (m.email ?? "").toLowerCase().includes(q); });

    return (
        <div className="bg-white rounded-xl border border-gray-300 overflow-hidden">
            <div className="px-4 pt-4 pb-2">
                <div className="flex  gap-2">
                    <input type="text" placeholder="Find members" value={memberSearch} onChange={(e) => setMemberSearch(e.target.value)} className="w-[60%] border border-[#b4b4b5] focus:outline-4 focus:border-[#1264a3] focus:outline-[#b7d0e3] rounded-lg px-3 py-1.5 text-[16px]" />
                    <select id="timezone" className="w-[40%] border border-[#b4b4b5] focus:outline-4 focus:border-[#1264a3] focus:outline-[#b7d0e3] text-gray-800 rounded-lg pb-1 px-2 cursor-pointer">
                        <option value="everyone">Everyone</option>
                        <option value="channel Managers">Channel Managers</option>
                        <option value="members">Members</option>
                        <option value="guests">Guests</option>
                    </select>
                </div>
                {isManager && <button onClick={() => setShowAddPeople((v) => !v)} className="flex items-center gap-2 text-sm text-[#1264A3] font-medium hover:underline w-fit"><span className="text-lg leading-none">+</span> Add people</button>}
            </div>
            {isManager && showAddPeople && (
                <div className="mx-4 mb-3 border border-gray-200 rounded-lg p-3 bg-gray-50">
                    <p className="text-xs text-gray-500 mb-2">You can only add people from this workspace.</p>
                    <input type="text" placeholder="ex. Nathalie, or james@acme.com" value={addQuery} onChange={(e) => setAddQuery(e.target.value)} className="w-full border border-gray-300 rounded px-3 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400 mb-2" />
                    <div className="max-h-40 overflow-y-auto">
                        {addablePeers.length === 0 ? <p className="text-xs text-gray-400 text-center py-2">No matching workspace members</p>
                            : addablePeers.map((p) => (
                                <button key={p.id} disabled={addLoading} onClick={() => onAddMember(p.id)} className="flex items-center gap-2 w-full px-2 py-1.5 hover:bg-gray-100 rounded text-sm text-left">
                                    <div className="relative h-7 w-7 shrink-0">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={resolveMediaUrl(p.avatar ?? undefined) ?? "/sidebar/init-avatar.png"} alt="" className="h-7 w-7 rounded object-cover" />
                                        <span className={`absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-white ${statusDot[p.status ?? "offline"] ?? "bg-gray-400"}`} />
                                    </div>
                                    <span>{p.display_name ?? p.name}</span>
                                </button>
                            ))}
                    </div>
                </div>
            )}
            <div className="divide-y divide-gray-100 max-h-96 overflow-y-auto">
                {filtered.length !== 0 ? <div className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50">
                    <div className="h-8 w-8 p-1.5 bg-blue-200 rounded shrink-0">
                        <img src="/images/profilePanel/plusUser.svg " alt="" className="h-5 w-5  rounded object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-800 truncate">Add People</p>
                    </div>
                </div>:""}
                {membersLoading ? <p className="text-sm text-gray-400 text-center py-6">Loading...</p>
                    : filtered.length === 0 ? <p className="text-sm text-gray-400 text-center py-6">No members found.</p>
                        : filtered.map((m) => {
                            const displayName = m.display_name ?? m.name;
                            const isCreatorRow = m.id === creatorId;
                            return (
                                <div key={m.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50">
                                    <div className="relative h-8 w-8 shrink-0">
                                        <img src={resolveMediaUrl(m.avatar ?? undefined) ?? "/sidebar/init-avatar.png"} alt="" className="h-8 w-8 rounded object-cover" />
                                        <span className={`absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border border-white ${statusDot[m.status ?? "offline"] ?? "bg-gray-400"}`} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-800 truncate">{displayName}{isCreatorRow && <span className="ml-1 text-xs text-gray-400">(manager)</span>}{m.id === selfId && <span className="ml-1 text-xs text-gray-400">(you)</span>}</p>
                                        {m.email && <p className="text-xs text-gray-400 truncate">{m.email}</p>}
                                    </div>
                                    {isManager && !isCreatorRow && <button disabled={removeLoadingId === m.id} onClick={() => onRemoveMember(m.id)} className="text-sm cursor-pointer font-semibold text-red-500 hover:underline hover:text-red-600 shrink-0 disabled:opacity-50">{removeLoadingId === m.id ? "..." : "Remove"}</button>}
                                </div>
                            );
                        })}
            </div>
        </div>
    );
}
