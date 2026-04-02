

// @author:Ra IlGwon

import { ArrowLeft, ArrowRight, Clock, HelpCircle } from "lucide-react";
import Image from 'next/image'
import { TooltipBottom } from "../../ui/TooltipBottom";
import './Topbar.css';

const Topbar = () => {
    return (
        <div>
            <div className="w-full bg-[#3f0e40] px-4 py-3 flex items-center h-[40px]">
                <div className="w-full flex items-center justify-center">
                    <div className="flex flex-row-reverse gap-3 text-gray-300 max-w-[350px]  w-full">
                        <TooltipBottom text="history">
                            <Clock size={18} className="cursor-pointer opacity-80 hover:opacity-100" />
                        </TooltipBottom>
                        <TooltipBottom text="forward in history">
                            <ArrowRight size={18} className="cursor-pointer opacity-80 hover:opacity-100" />
                        </TooltipBottom>
                        <TooltipBottom text="Back in history">
                            <ArrowLeft size={18} className="cursor-pointer opacity-80 hover:opacity-100" />
                        </TooltipBottom>
                    </div>
                    <div className="relative flex-1 mx-4 w-full max-w-[620px]">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="absolute w-5 h-4 top-1.5 left-2.5 text-gray-200">
                            <path fillRule="evenodd" d="M10.5 3.75a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM2.25 10.5a8.25 8.25 0 1 1 14.59 5.28l4.69 4.69a.75.75 0 1 1-1.06 1.06l-4.69-4.69A8.25 8.25 0 0 1 2.25 10.5Z" clipRule="evenodd" />
                        </svg>
                        <input
                            className="w-full bg-[#5a2a5a] h-[28px] max-w-[605px] placeholder-gray-300 text-gray-200 text-sm rounded-md pl-10 pr-3 py-2 transition duration-300 ease focus:outline-none focus:border-slate-400 hover:border-slate-300 shadow-sm focus:shadow"
                            placeholder='Try asking "Where is the message about __?"'
                        />
                    </div>
                    <div className="p-[2px] border-[.5px] border-white/50 rounded-lg">
                        <div className="relative rounded-md w-5 h-5 flex overflow-hidden cursor-pointer" suppressHydrationWarning>
                            <Image
                                src="/images/Topbar/slackbot.png"
                                alt="slackbot"
                                width={20}
                                height={20}
                                unoptimized
                                className="absolute w-auto max-w-none h-5 top-0 left-0 transition-transform duration-[.02s] hover:translate-x-[-100px]"
                                suppressHydrationWarning
                            />
                        </div>
                    </div>
                </div>
                <HelpCircle size={18} className="text-gray-300 cursor-pointer" />
            </div>
        </div>
    )
}
export default Topbar