"use client";

export function GroupsTab() {
    return (
        <div className="p-4 px-[15%]">
            <div className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 bg-white mb-4 focus-within:border-[#1264a3]">
                <img src="/images/chats/search.svg" alt="" className="w-5 h-5 text-gray-300" />
                <input type="text" placeholder="Search by team name, project or department" className="flex-1 outline-none text-[14px] placeholder-gray-400 bg-transparent" />
            </div>
            <div className="flex flex-col items-center justify-center py-16 gap-2 text-center">
                <h2 className="text-[17px] font-bold text-[#1d1c1d]">No results</h2>
                <p className="text-[14px] text-gray-500">No user groups have been created yet</p>
            </div>
        </div>
    );
}
