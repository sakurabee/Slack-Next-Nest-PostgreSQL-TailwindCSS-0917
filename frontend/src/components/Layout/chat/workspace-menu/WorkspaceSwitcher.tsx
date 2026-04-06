"use client";

import { useRouter } from "next/navigation";

type OtherWorkspace = { id: number; name: string; avatar?: string | null; creator_email?: string | null };

type Props = { otherWorkspaces: OtherWorkspace[]; onSwitch: (ws: OtherWorkspace) => void; onClose?: () => void };

export function WorkspaceSwitcher({ otherWorkspaces, onSwitch, onClose }: Props) {
    const router = useRouter();
    return (
        <div className="mb-1">
            <p className="text-[12px] text-[#7a7979] px-2 pb-1 font-medium">Never miss a notification</p>
            <p className="text-[12px] text-[#1264a3] px-2 pb-2 cursor-pointer hover:underline">Get the Slack app to see notifications from your other workspaces</p>
            <div className={otherWorkspaces.length >= 2 ? "max-h-[200px] overflow-y-auto" : ""}>
                {otherWorkspaces.map((ws) => (
                    <div key={ws.id} className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-[#f0eef0] cursor-pointer" onClick={() => onSwitch(ws)}>
                        <div className="w-[32px] h-[32px] rounded-md bg-[#611f69] flex items-center justify-center text-white text-sm font-semibold shrink-0">{ws.name.charAt(0).toUpperCase()}</div>
                        <div className="min-w-0">
                            <div className="text-[14px] font-semibold truncate">{ws.name}</div>
                            <div className="text-[12px] text-[#7a7979] truncate">{ws.creator_email ?? ""}</div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-[#f0eef0] cursor-pointer" onClick={() => { onClose?.(); router.push("/auth/workspace/name"); }}>
                <div className="w-[32px] h-[32px] rounded-md border-2 border-dashed border-[#aaa] flex items-center justify-center text-[#555] text-lg font-light shrink-0">+</div>
                <span className="text-[14px] font-medium">Add a workspace</span>
            </div>
        </div>
    );
}
