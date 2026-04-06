"use client";

import { getHttpOrigin } from "@/config/publicBackend";

export interface WorkspaceMember {
    id: number;
    name: string;
    display_name?: string | null;
    avatar?: string | null;
    status: string;
}

export function avatarUrl(avatar: string | null | undefined): string | null {
    if (!avatar) return null;
    if (avatar.startsWith("http")) return avatar;
    return `${getHttpOrigin()}${avatar}`;
}

export function MemberAvatars({ members }: { members: WorkspaceMember[] }) {
    const shown = members.slice(0, 5);
    return (
        <div className="flex items-center">
            {shown.map((m, i) => {
                const src = avatarUrl(m.avatar);
                return src ? (
                    <img key={m.id} src={src} alt={m.name} title={m.display_name ?? m.name}
                        className="w-[26px] h-[26px] rounded-[8px] border-2 border-white object-cover"
                        style={{ marginLeft: i === 0 ? 0 : -8 }}
                    />
                ) : (
                    <div key={m.id} title={m.display_name ?? m.name}
                        className="w-[26px] h-[26px] rounded-[8px] border-2 border-white bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center text-white text-[10px] font-bold"
                        style={{ marginLeft: i === 0 ? 0 : -8 }}
                    >
                        {(m.display_name ?? m.name).charAt(0).toUpperCase()}
                    </div>
                );
            })}
        </div>
    );
}
