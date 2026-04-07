"use client";

import { DiscoverBox } from "@/components/Layout/main/DiscoverBox";
import { Sparkles } from "lucide-react";

export function AuthDiscoverSection() {
    return (
        <div className="space-y-4 mt-auto">
            <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl z-10">
                <img src="/star1.svg" alt="shining start" className="w-6 h-6" /> 
                <p className="text-md font-bold text-gray-800">Discover more</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <DiscoverBox title="Download Slack for Windows" description="Stay up to date on notifications." buttonText="Download App" bgColor="bg-[#f8f8f8]" height="230px" image="/Download-mobile.png" imageSize="w-30" />
                <DiscoverBox title="Connect your apps." description="Choose from over 2,600 apps, or build your own." bgColor="bg-[#f8f8f8]" buttonText="Browse Apps" image="/Settings@2x.png" imageSize="w-30" />
                <DiscoverBox title="Quick start guide to Slack" description="Learn the basics of using Slack." bgColor="bg-[#f8f8f8]" buttonText="Get started" image="/Apps@2x.png" imageSize="w-30" />
            </div>
            <div className="w-full flex flex-col justify-center text-center my-12">
                <h4 className="font-bold">Need support?</h4>
                <p>Find the help you need in our{" "}<a className="text-blue-800 hover:underline mb-2 cursor-pointer">Help Center</a></p>
            </div>
        </div>
    );
}
