"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useChannel } from "@/hooks/useChannel";
import { api } from "@/services/api";
import { resolveMediaUrl } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { usePanel } from "@/providers/panelProvider";
import { useMessage } from "@/hooks/useMessage";
import { chatPath } from "@/lib/channelSlug";

type WorkspaceUser = {
    id: number;
    name: string;
    display_name?: string | null;
    avatar?: string | null;
    status?: string | null;
    email: string;
    title?: string | null;
};

type ChannelInfo = {
    id: number;
    name: string;
    is_private: boolean;
    isDM: boolean;
    members: { id: number; name: string; display_name?: string | null; avatar?: string | null }[];
};

type Tab = "people" | "channels" | "groups" | "external" | "invitations";

function statusDotClass(status?: string | null) {
    switch (status) {
        case "away": return "bg-amber-400";
        case "busy": return "bg-red-500";
        case "offline": return "bg-gray-400";
        default: return "bg-emerald-500";
    }
}

export default function DirectoriesPage() {
    const [tab, setTab] = useState<Tab>("people");
    const [users, setUsers] = useState<WorkspaceUser[]>([]);
    const [usersLoading, setUsersLoading] = useState(false);
    const [channelSearch, setChannelSearch] = useState("");
    const [peopleSearch, setPeopleSearch] = useState("");
    const [channelsBannerDismissed, setChannelsBannerDismissed] = useState(false);
    const { user: self } = useAuth();
    const { channels, currentWorkspaceId } = useChannel();
    const router = useRouter();
    const { openProfile } = usePanel();
    const { closeThread } = useMessage();
    const [path, setPath] = useState();
    const selfId = self?.id != null ? Number(self.id) : null;

    useEffect(() => {
        if (tab !== "people") return;
        const wsId = currentWorkspaceId ?? (typeof window !== "undefined" ? Number(localStorage.getItem("currentWorkspaceId")) || null : null);
        if (!wsId) return;
        setUsersLoading(true);
        // Fetch all workspace members (including self for "That's you!" card)
        api.get<{ ok: boolean; members: WorkspaceUser[] }>(`/workspaces/${wsId}/members`)
            .then((res) => {
                const list = Array.isArray(res?.members) ? res.members : [];
                // Re-insert self at the front so the user sees themselves first
                if (self && !list.some((u) => u.id === selfId)) {
                    const selfEntry: WorkspaceUser = {
                        id: Number(self.id),
                        name: self.name ?? '',
                        display_name: self.display_name ?? null,
                        avatar: self.avatar ?? null,
                        status: self.status ?? null,
                        email: self.email,
                        title: null,
                    };
                    setUsers([selfEntry, ...list]);
                } else {
                    setUsers(list);
                }
            })
            .catch(console.error)
            .finally(() => setUsersLoading(false));
    }, [tab, selfId, currentWorkspaceId]);

    const publicChannels = channels.filter((c) => !c.isDM && !c.is_private);
    const filteredChannels = publicChannels.filter((c) =>
        c.displayName.toLowerCase().includes(channelSearch.toLowerCase())
    );
    const filteredUsers = users.filter((u) => {
        const q = peopleSearch.toLowerCase();
        return (u.display_name ?? u.name).toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
    });

    const tabs: { key: Tab; label: string }[] = [
        { key: "people", label: "People" },
        { key: "channels", label: "Channels" },
        { key: "groups", label: "User Groups" },
        { key: "external", label: "External" },
        { key: "invitations", label: "Invitations" },
    ];

    return (
        <div className="h-full overflow-y-auto bg-white px-[15%]">
            {/* Header */}
            <div className="px-6 pt-5 pb-0 border-b border-gray-200">
                <h1 className="text-[18px] font-bold text-[#1d1c1d] mb-3">Directories</h1>
                <div className="flex gap-7">
                    {tabs.map((t) => {
                        const def = "/images/chats/";
                        return (
                            <>
                                <button
                                    key={t.key}
                                    onClick={() => setTab(t.key)}
                                    className={`flex items-center gap-1.5 px-4 py-2 text-[14px] font-medium border-b-2 transition-colors cursor-pointer ${tab === t.key
                                        ? "border-[#611f69] text-[#1d1c1d]"
                                        : "border-transparent text-gray-500 hover:text-[#1d1c1d]"
                                        }`}
                                >
                                    <img src={def as any + `${t.label}` as any + ".svg" as any} className="w-4" />
                                    {t.label}
                                </button>
                            </>
                        )
                    })}
                </div>
            </div>

            <div >

                {/* ── PEOPLE TAB ── */}
                {tab === "people" && (
                    <div className="px-4 py-4">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="flex-1 flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 bg-white focus-within:border-[#1264a3] focus-within:ring-1 focus-within:ring-[#1264a3]">
                                <span className="text-gray-400">
                                    <img src="/images/chats/search.svg" alt="" className="w-5 h-5 text-gray-300" />
                                </span>
                                <input
                                    type="text"
                                    placeholder="Search for people"
                                    value={peopleSearch}
                                    onChange={(e) => setPeopleSearch(e.target.value)}
                                    className="flex-1 outline-none text-[14px] text-[#1d1c1d] placeholder-gray-400 bg-transparent"
                                />
                            </div>
                            <button className="px-4 py-1.5 border border-gray-300 rounded-md text-[16px] font-bold text-[#1d1c1d] hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap">
                                Invite People
                            </button>
                        </div>

                        {/* Filter row */}
                        <div className="flex items-center gap-2 mb-4">
                            <button className="flex items-center pr-2 pl-3  py-1.5 border border-gray-300 rounded-md text-[14px] font-bold text-[#1d1c1d] hover:bg-gray-100 cursor-pointer">
                                Title <span className="text-[10px] ">
                                    <img src="/images/chats/under-direction.png" alt="" className="w-5  h-5" />
                                </span>
                            </button>

                            <button className="flex items-center pr-2 pl-3  py-1.5 border border-gray-300 rounded-md text-[14px] font-bold text-[#1d1c1d] hover:bg-gray-100 cursor-pointer">
                                Location <span className="text-[10px] ">
                                    <img src="/images/chats/under-direction.png" alt="" className="w-5  h-5" />
                                </span>
                            </button>

                            <button className="flex items-center gap-1 px-3 py-1.5 text-[14px] font-bold text-[#1264a3] hover:underline cursor-pointer">
                                <img src="/images/chats/three_line.svg" alt="" className="w-4" /> Filters
                            </button>
                            <div className="ml-auto">
                                <button className="flex items-center pr-2 pl-3  py-1.5 border border-gray-300 rounded-md text-[14px] font-bold text-[#1d1c1d] hover:bg-gray-100 cursor-pointer">
                                    Most recommended <span className="text-[10px] ">
                                        <img src="/images/chats/under-direction.png" alt="" className="w-5  h-5" />
                                    </span>
                                </button>
                            </div>
                        </div>

                        {usersLoading ? (
                            <div className="text-sm text-gray-400 py-8 text-center">Loading…</div>
                        ) : (
                            <div className="grid grid-cols-4 gap-3">
                                {filteredUsers.map((u) => {
                                    const avatarSrc = resolveMediaUrl(u.avatar) ?? "/sidebar/init-avatar.png";
                                    const label = u.display_name || u.name;
                                    const isSelf = u.id === selfId;
                                    return (
                                        <div
                                            key={u.id}
                                            className="group relative bg-white border border-gray-200 rounded-xl overflow-hidden cursor-pointer hover:shadow-md transition-shadow"
                                            onClick={() => {
                                                if (isSelf) { closeThread(); openProfile(); }
                                            }}
                                        >
                                            {/* Avatar */}
                                            <div className="h-[140px] bg-gray-100 overflow-hidden relative">
                                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                                <img src={avatarSrc} alt={label} className="w-full h-full object-cover" />
                                                {isSelf && (
                                                    <button className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 bg-white/90 rounded-md text-[12px] font-medium text-[#1d1c1d] shadow hover:bg-white transition-colors">
                                                        ✏️ Edit
                                                    </button>
                                                )}
                                            </div>
                                            {/* Info */}
                                            <div className="px-3 py-2">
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
                )}

                {/* ── CHANNELS TAB ── */}
                {tab === "channels" && (
                    <div>
                        <div className="flex items-center gap-3 p-4">
                            <div className="flex-1 flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 bg-white focus-within:border-[#1264a3] focus-within:ring-1 focus-within:ring-[#1264a3]">
                                <span className="text-gray-400">
                                    <img src="/images/chats/search.svg" alt="" className="w-5 h-5 text-gray-300" />
                                </span>
                                <input
                                    type="text"
                                    placeholder="Search for channels"
                                    value={channelSearch}
                                    onChange={(e) => setChannelSearch(e.target.value)}
                                    className="flex-1 outline-none text-[14px] text-[#1d1c1d] placeholder-gray-400 bg-transparent"
                                />
                            </div>
                            <button className="px-4 py-1.5 bg-white border border-gray-300 rounded-md text-[16px] font-bold text-[#1d1c1d] hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap">
                                Create Channel
                            </button>
                        </div>

                        {/* Banner */}
                        {!channelsBannerDismissed && (
                            <div className="relative  bg-[#b9e1ff94] p-15 mb-4 flex items-start justify-between">
                                <button onClick={() => setChannelsBannerDismissed(true)} className="absolute top-5 right-7 text-gray-500 hover:text-gray-800 font-bold cursor-pointer">✕</button>
                                <div >
                                    <h2 className="text-[22px] font-bold text-[#1d1c1d] mb-1">Organize your team's conversations</h2>
                                    <p className="text-[14px] text-gray-600 mb-3">
                                        Channels are spaces for gathering all the right people, messages, files and tools. Organize them by any project, group, initiative or topic of your choosing.
                                    </p>
                                    <button className="px-4 py-1.5 border border-gray-400 rounded-md text-[16px] bg-white font-bold text-[#1d1c1d] hover:bg-white/60 transition-colors cursor-pointer">
                                        Create a channel
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Filter row */}
                        <div className="flex items-center gap-2 mb-2 px-4">
                            {["All channels", "Any channel type", "Workspaces"].map((f) => (
                                <button key={f} className="flex items-center pr-1 pl-2 py-1.5 border border-gray-300 rounded-md text-[12px] text-[#1d1c1d] font-bold hover:bg-gray-100 cursor-pointer">
                                    {f} <span className="text-[10px] ml-1">
                                        <img src="/images/chats/under-direction.png" alt="" className="w-4 h-4" />
                                    </span>
                                </button>
                            ))}
                            <button className="flex items-center gap-1 px-3 py-1.5 text-[13px] text-[#1264a3] hover:underline cursor-pointer">
                                <img src="/images/chats/three_line.svg" alt="" className="w-4" /> Filters</button>
                            <div className="ml-auto">
                                <button className="flex items-center pr-1 pl-2 py-1.5 border border-gray-300 rounded-md text-[13px] text-[#1d1c1d] hover:bg-gray-100 cursor-pointer font-bold">
                                    Most recommended <span className="text-[10px] ml-1">
                                        <img src="/images/chats/under-direction.png" alt="" className="w-4 h-4" />
                                    </span>
                                </button>
                            </div>
                        </div>

                        <div className="bg-white border mx-4 border-gray-200 rounded-xl overflow-hidden divide-y divide-gray-100">
                            {filteredChannels.length === 0 ? (
                                <div className="px-4 py-6 text-sm text-gray-400 text-center">No channels found.</div>
                            ) : (
                                filteredChannels.map((ch) => {
                                    const memberCount = (ch.members ?? []).length;
                                    return (
                                        <div
                                            key={ch.id}
                                            className="px-4 py-3 hover:bg-gray-50 cursor-pointer transition-colors"
                                            onClick={() => router.push(chatPath(ch.id, false))}
                                        >
                                            <div className="flex items-center gap-1 mb-0.5">
                                                <span className="text-[15px] font-semibold text-[#1d1c1d]"># {ch.displayName}</span>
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
                )}

                {/* ── USER GROUPS TAB ── */}
                {tab === "groups" && (
                    <div className="p-4">
                        <div className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 bg-white mb-4 focus-within:border-[#1264a3]">
                            <span className="text-gray-400">
                                <img src="/images/chats/search.svg" alt="" className="w-5 h-5 text-gray-300" />
                            </span>
                            <input type="text" placeholder="Search by team name, project or department" className="flex-1 outline-none text-[14px] placeholder-gray-400 bg-transparent" />
                        </div>
                        <div className="flex items-center gap-2 mb-6">
                            <button className="flex items-center pr-1 pl-2 py-1.5 border border-gray-300 rounded-md text-[13px] text-[#1d1c1d] hover:bg-gray-100 font-bold cursor-pointer">
                                Workspaces <span className="text-[10px] ml-1">
                                    <img src="/images/chats/under-direction.png" className="w-4 h-4" alt="" />
                                </span>
                            </button>
                            <button className="px-3 py-1.5 border border-gray-300 rounded-md text-[13px] text-[#1d1c1d] font-bold hover:bg-gray-100 cursor-pointer">
                                Exclude deactivated
                            </button>
                            <div className="ml-auto">
                                <button className="flex items-center pr-1 pl-2 py-1.5 border border-gray-300 rounded-md text-[13px] text-[#1d1c1d] hover:bg-gray-100 font-bold cursor-pointer">
                                    A to Z <span className="text-[10px] ml-1">
                                        <img src="/images/chats/under-direction.png" className="w-4 h-4" alt="" />
                                    </span>
                                </button>
                            </div>
                        </div>
                        <div className="flex flex-col items-center justify-center py-16 gap-2 text-center">
                            <h2 className="text-[17px] font-bold text-[#1d1c1d]">No results</h2>
                            <p className="text-[14px] text-gray-500">No user groups have been created yet</p>
                        </div>
                    </div>
                )}

                {/* ── EXTERNAL TAB ── */}
                {tab === "external" && (
                    <div >
                        <div className="flex items-center gap-3 p-4">
                            <div className="flex-1 flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 bg-white focus-within:border-[#1264a3]">
                                <span className="text-gray-400">
                                    <img src="/images/chats/search.svg" alt="" className="w-5 h-5 text-gray-300" />
                                </span>
                                <input type="text" placeholder="Search for people by their name, company, or email address" className="flex-1 outline-none text-[14px] placeholder-gray-400 bg-transparent" />
                            </div>
                            <button className="px-4 py-2 bg-white border border-gray-300 rounded-md text-[14px] font-bold text-[#1d1c1d] hover:bg-gray-100 cursor-pointer whitespace-nowrap ">
                                Create Channel <span className="ml-1 text-[11px] bg-[#611f69] text-white px-1.5 py-0.5 rounded font-bold">PRO</span>
                            </button>
                            <button className="px-4 py-2 bg-white border border-gray-300 rounded-md text-[14px] font-bold text-[#1d1c1d] hover:bg-gray-100 cursor-pointer whitespace-nowrap">
                                Start a DM
                            </button>
                        </div>

                        {/* Hero */}
                        <div className="bg-[#f5f0e8] px-4 py-15 items-center justify-between mb-6">
                            <div className="max-w-[60%]">
                                <h2 className="text-[18px] font-bold text-[#1d1c1d] mb-2">Work with people outside Midas in Slack</h2>
                                <p className="text-[14px] text-gray-600">
                                    Move your conversations out of siloed email threads and collaborate with external people, clients, vendors, and partners in Slack.
                                </p>
                            </div>

                            <div className="grid grid-cols-2 gap-4 pt-18">
                                <div className="border border-gray-200 rounded-xl p-5 bg-white">
                                    <h3 className="text-[15px] font-bold text-[#1d1c1d] mb-1">Create a channel with external people</h3>
                                    <p className="text-[13px] text-gray-500 mb-4">Work with multiple people and organizations outside of Midas</p>
                                    <button className="px-4 py-2 bg-[#007a5a] hover:bg-[#148567] text-white rounded-md text-[14px] font-semibold transition-colors cursor-pointer">
                                        Create Channel
                                    </button>
                                </div>
                                <div className="border border-gray-200 rounded-xl p-5 bg-white">
                                    <h3 className="text-[15px] font-bold text-[#1d1c1d] mb-1">Talk one-on-one</h3>
                                    <p className="text-[13px] text-gray-500 mb-4">Talk one-on-one with anyone outside of Midas</p>
                                    <button className="px-4 py-2 border border-gray-300 rounded-md text-[14px] font-medium text-[#1d1c1d] hover:bg-gray-100 transition-colors cursor-pointer">
                                        Start a DM
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Action cards */}

                        {/* Steps */}
                        <div className="text-center">
                            <h3 className="text-[16px] font-bold text-[#1d1c1d] mb-6">How to create channels with external people</h3>
                            <div className="flex items-start justify-center gap-0 relative">
                                {[
                                    { n: 1, title: "Create a channel", desc: "Invite people from outside Midas to the channel using their email address." },
                                    { n: 2, title: "Partners accept your invite", desc: "Upon accepting your invite, they'll set up the shared channel in their own workspace." },
                                    { n: 3, title: "Work securely and efficiently", desc: "Your invitees will only have access to the conversations they're invited to." },
                                ].map((step, i) => (
                                    <div key={step.n} className="flex-1 flex flex-col items-center px-4 relative">
                                        {i < 2 && <div className="absolute top-4 left-1/2 w-full border-t-2 border-dashed border-gray-300" />}
                                        <div className="w-8 h-8 rounded-full bg-[#611f69] text-white flex items-center justify-center text-[13px] font-bold z-10 mb-3">{step.n}</div>
                                        <p className="text-[14px] font-semibold text-[#1d1c1d] mb-1">{step.title}</p>
                                        <p className="text-[13px] text-gray-500 text-center">{step.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* ── INVITATIONS TAB ── */}
                {tab === "invitations" && (
                    <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
                        <h2 className="text-[18px] font-bold text-[#1d1c1d]">Track your invitations</h2>
                        <p className="text-[14px] text-gray-500 max-w-sm">
                            You'll see the status of invitations you've sent and received here.
                        </p>
                        <button className="mt-1 px-4 font-bold  border border-gray-300 rounded-md text-[14px] text-[#1d1c1d] hover:bg-gray-100 transition-colors cursor-pointer">
                            Learn more
                        </button>
                        <button className="text-[16px] text-[#1264a3] hover:underline cursor-pointer">
                            Contact an admin to use Slack Connect
                        </button>
                        <div className="mt-4 border-t border-gray-200 pt-4 w-64 text-left space-y-2">
                            <p className="text-[13px] text-gray-500">1. Invite someone to join a channel via email or link.</p>
                            <p className="text-[13px] text-gray-500">2. Depending on your company, admins may need to sign off.</p>
                            <p className="text-[13px] text-gray-500">3. They're in! And they can add their coworkers, too.</p>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}
