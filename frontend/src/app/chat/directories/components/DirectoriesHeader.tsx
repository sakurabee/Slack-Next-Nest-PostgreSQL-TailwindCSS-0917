"use client";

type Tab = "people" | "channels" | "groups" | "external" | "invitations";

const tabs: { key: Tab; label: string }[] = [
    { key: "people", label: "People" },
    { key: "channels", label: "Channels" },
    { key: "groups", label: "User Groups" },
    { key: "external", label: "External" },
    { key: "invitations", label: "Invitations" },
];

export function DirectoriesHeader({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
    return (
        <div className="px-6 pt-5 pb-0 border-b border-gray-200 px-[15%]">
            <h1 className="text-[18px] font-bold text-[#1d1c1d] mb-3">Directories</h1>
            <div className="flex ">
                {tabs.map((t) => (
                    <button
                        key={t.key}
                        onClick={() => setTab(t.key)}
                        className={`flex items-center font-sans gap-1.5 px-3 py-1 text-[14px] font-medium border-b-2 transition-colors cursor-pointer ${tab === t.key ? "border-[#611f69] text-[#1d1c1d]" : "border-transparent text-gray-500 hover:text-[#1d1c1d]"}`}
                    >
                        <img src={`/images/chats/${t.label}.svg`} className="w-4" alt={t.label} />
                        {t.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
