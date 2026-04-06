"use client";

type Props = { workspaceName: string; creatorEmail: string };

export function WorkspaceMenuHeader({ workspaceName, creatorEmail }: Props) {
    const initial = workspaceName.charAt(0).toUpperCase();
    return (
        <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-[36px] h-[36px] rounded-md bg-[#8f8f8f] flex items-center justify-center text-[#dddbdb] text-sm font-semibold shrink-0">
                <p className="text-[20px]">{initial}</p>
            </div>
            <div className="min-w-0">
                <div className="text-[15px] font-semibold truncate">{workspaceName}</div>
                <div className="text-[13px] text-[#7a7979] truncate">{creatorEmail}</div>
            </div>
        </div>
    );
}
