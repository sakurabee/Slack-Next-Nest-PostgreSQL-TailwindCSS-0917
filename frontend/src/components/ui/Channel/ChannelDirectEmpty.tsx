"use client";

// @author:Ra IlGwon

export default function ChannelDirectEmpty() {
    return (
        <div className="flex flex-col  text-center px-6 py-8 text-gray-300">
            {/* Top section */}
            <div className="flex gap-3">
                <div className="text-1xl">🐳</div>
                <div className=" text-left">
                    <p className="text-sm leading-relaxed max-w-xs">
                        Slack is better when everyone’s here. Add your team and get the conversation started.
                    </p>
                    <button className="mt-2 px-4 py-2 border border-gray-600 rounded-md text-white text-sm hover:bg-[#2a2d31]">
                        Add Coworkers
                    </button>
                </div>
            </div>
            {/* Divider */}
            <div className="w-full border-t border-[#2a2d31] my-6" />
            {/* Bottom section */}
            <div className="flex flex-col items-center gap-2">
                <div className="text-3xl">🙌</div>
                <p className="text-white font-semibold">
                    You’re all caught up
                </p>
                <p className="text-sm text-gray-400">
                    Nice work!
                </p>
                <button className="text-blue-400 text-sm hover:underline">
                    Show all DMs
                </button>
            </div>
        </div>
    );
}