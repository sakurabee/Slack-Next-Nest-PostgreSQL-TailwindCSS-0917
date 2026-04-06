"use client";

import { ProfilePanel } from "@/components/ui/Profile/ProfilePanel";
import { resolveMediaUrl } from "@/lib/utils";
import { useAuth } from "@/hooks/useAuth";

const DEFAULT_AVATAR = "/images/profilePanel/user.png";

type Props = {
    profileUser: any;
    profileW: number;
    onClose: () => void;
    onEditProfile?: () => void;
    onProfileHandleDrag: (e: React.MouseEvent) => void;
};

export function ProfilePanelSection({ profileUser, profileW, onClose, onEditProfile, onProfileHandleDrag }: Props) {
    const { user } = useAuth();
    const fallbackUser = {
        isSelf: true,
        name: user?.name ?? "User",
        name1: user?.display_name ?? user?.name ?? "User",
        avatar: resolveMediaUrl(user?.avatar) ?? DEFAULT_AVATAR,
        email: user?.email ?? "",
        status: (user?.status === "online" || user?.status === "offline") ? user.status : "online",
        lastSeen: "local time",
    };

    return (
        <>
            <div
                role="separator"
                aria-orientation="vertical"
                aria-label="Resize profile panel"
                className="relative w-0 shrink-0 cursor-col-resize select-none outline-none focus:outline-none"
                onMouseDown={onProfileHandleDrag}
            >
                <div className="absolute inset-y-0 -left-1 -right-1 z-10 hover:bg-[#1264a3]/25 transition-colors" />
            </div>
            <div className="shrink-0 h-[calc(100vh-44px)] overflow-hidden rounded-r-lg shadow-[-4px_0_8px_rgba(0,0,0,0.1)]" style={{ width: profileW }}>
                <ProfilePanel
                    user={profileUser ?? fallbackUser}
                    onClose={onClose}
                    onEditProfile={profileUser?.isSelf !== false ? onEditProfile : undefined}
                />
            </div>
        </>
    );
}
