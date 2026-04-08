"use client";

type Props = { workspaceName: string; creatorEmail: string };

export function WorkspaceMenuHeader({ workspaceName, creatorEmail }: Props) {
    const initial = workspaceName.charAt(0).toUpperCase();
    return (
        <div className="flex items-center gap-3 px-5 pt-5 pb-1">
            <div className="w-9 h-9 rounded-md bg-[#686363] flex items-center justify-center text-[#e9e9e9] text-sm font-semibold shrink-0">
                <p className="text-[20px]">{initial}</p>
            </div>
            <div className="min-w-0">
                <div className="text-[15px] text-[#222121] font-semibold truncate">{workspaceName}</div>
                <div className="text-[13px] text-[#696868] truncate">{creatorEmail}</div>
            </div>
        </div>
    );
}
