"use client";

export function InvitationsTab() {
    return (
        <div className="flex flex-col items-center justify-center py-16 gap-4 text-center">
            <h2 className="text-[18px] font-bold text-[#1d1c1d]">Track your invitations</h2>
            <p className="text-[14px] text-gray-500 max-w-sm">You'll see the status of invitations you've sent and received here.</p>
            <button className="mt-1 px-4 font-bold border border-gray-300 rounded-md text-[14px] text-[#1d1c1d] hover:bg-gray-100 transition-colors cursor-pointer">Learn more</button>
            <button className="text-[16px] text-[#1264a3] hover:underline cursor-pointer">Contact an admin to use Slack Connect</button>
            <div className="mt-4 border-t border-gray-200 pt-4 w-64 text-left space-y-2">
                <p className="text-[13px] text-gray-500">1. Invite someone to join a channel via email or link.</p>
                <p className="text-[13px] text-gray-500">2. Depending on your company, admins may need to sign off.</p>
                <p className="text-[13px] text-gray-500">3. They're in! And they can add their coworkers, too.</p>
            </div>
        </div>
    );
}
