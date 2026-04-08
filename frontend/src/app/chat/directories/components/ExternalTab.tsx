"use client";

const steps = [
    { n: 1, title: "Create a channel", desc: "Invite people from outside Midas to the channel using their email address." },
    { n: 2, title: "Partners accept your invite", desc: "Upon accepting your invite, they'll set up the shared channel in their own workspace." },
    { n: 3, title: "Work securely and efficiently", desc: "Your invitees will only have access to the conversations they're invited to." },
];

export function ExternalTab() {
    return (
        <div >
            <div className="flex items-center gap-3 p-4 px-[15%]">
                <div className="flex-1 flex items-center gap-2 border border-gray-300 rounded-md px-3 py-2 bg-white focus-within:border-[#1264a3]">
                    <img src="/images/chats/search.svg" alt="" className="w-5 h-5 text-gray-300" />
                    <input type="text" placeholder="Search for people by their name, company, or email address" className="flex-1 outline-none text-[14px] placeholder-gray-400 bg-transparent" />
                </div>
            </div>
            <div className="bg-[#f5f0e8] px-4 py-15 mb-6 ">
                <div className="max-w-full flex  px-[15%] gap-[30px] ">

                    <div className="max-w-[70%] flex  gap-[15px] flex-col justify-center ">
                        <h2 className="text-[22px]  font-bold text-[#1d1c1d] mb-2 ">Work with people outside Midas in Slack</h2>
                        <p className="text-[15px] text-gray-600">Move your conversations out of siloed email threads and collaborate with external people, clients, vendors, and partners in Slack.</p>
                    </div>
                    <div className="max-w-[30%] ">
                        <img src="/images/DirectoriesHeader/chat_humans.svg" alt="" />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-18 px-[15%]">
                    <div className="border border-gray-200 rounded-xl p-5 bg-white">
                        <h3 className="text-[15px] font-bold text-[#1d1c1d] mb-1">Create a channel with external people</h3>
                        <p className="text-[13px] text-gray-500 mb-4">Work with multiple people and organizations outside of Midas</p>
                        <button className="px-4 py-2 bg-[#007a5a] hover:bg-[#148567] text-white rounded-md text-[14px] font-semibold transition-colors cursor-pointer">Create Channel</button>
                    </div>
                    <div className="border border-gray-200 rounded-xl p-5 bg-white">
                        <h3 className="text-[15px] font-bold text-[#1d1c1d] mb-1">Talk one-on-one</h3>
                        <p className="text-[13px] text-gray-500 mb-4">Talk one-on-one with anyone outside of Midas</p>
                        <button className="px-4 py-2 border border-gray-300 rounded-md text-[14px] font-medium text-[#1d1c1d] hover:bg-gray-100 transition-colors cursor-pointer">Start a DM</button>
                    </div>
                </div>
            </div>
            <div className="text-center">
                <h3 className="text-[16px] font-bold text-[#1d1c1d] mb-6">How to create channels with external people</h3>
                <div className="flex items-start justify-center gap-0 relative">
                    {steps.map((step, i) => (
                        <div key={step.n} className="flex-1 flex flex-col items-center px-4 relative">
                            {i < 2 && <div className="absolute top-4 left-1/2 w-full border-t-2 border-dashed border-gray-300" />}
                            <div className="w-8 h-8 rounded-full bg-[#611f69] text-white flex items-center justify-center text-[13px] font-bold z-10 mb-3">{step.n}</div>
                            <p className="text-[14px] font-semibold text-[#1d1c1d] mb-1">{step.title}</p>
                            <p className="text-[13px] text-gray-500 text-center">{step.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
