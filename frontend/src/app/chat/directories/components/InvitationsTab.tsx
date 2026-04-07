"use client";

export function InvitationsTab() {
    return (
        <div className="flex flex-col items-center justify-center gap-3 text-center h-full">
            <img src="/letter.png" alt="open letter" className="w-28 h-28" />
            <h2 className="text-[18px] font-bold text-[#1d1c1d]">Track your invitations</h2>
            <p className="text-[14px] text-gray-500 max-w-80">You'll see the status of invitations you've sent and received here.</p>
            <button className="mt-1 px-4 font-bold border border-gray-300 rounded-md text-[14px] text-[#1d1c1d] hover:bg-gray-100 transition-colors cursor-pointer">Learn more</button>
            <button className="text-[14px] font-sans text-[#1264a3] hover:underline cursor-pointer">Contact an admin to use Slack Connect</button>
            <div className="border-b border-gray-400 w-40 pt-5"></div>
            <div className="mt-2 pt-2 w-88 text-center space-y-2">
                <p className="text-[13px] text-gray-500">1. Invite someone to join a channel via email or link.</p>
                <p className="text-[13px] text-gray-500">2. Depending on your company, admins may need to sign off.</p>
                <p className="text-[13px] text-gray-500">3. They're in! And they can add their coworkers, too.</p>
            </div>
        </div>
    );
}
