"use client";

type Props = { channelId: string; resolvedCreatorName: string; resolvedCreatedDate: string };

export function AboutTab({ channelId, resolvedCreatorName, resolvedCreatedDate }: Props) {
    return (
        <div>
            <div className="rounded-xl border-gray-300 border bg-white">
                <div className="relative space-y-4 text-gray-700 py-3 border-b border-gray-300 px-5">
                    <strong>Topic</strong>
                    <button className="absolute right-5 text-[15px] text-[#1264A3] font-medium hover:underline cursor-pointer">Edit</button><br />
                    <span className="text-gray-600 cursor-pointer hover:underline">Add a topic</span>
                </div>
                <div className="relative space-y-4 text-gray-700 py-3 border-b border-gray-300 px-5">
                    <strong>Description</strong>
                    <button className="absolute right-5 text-[15px] text-[#1264A3] font-medium hover:underline cursor-pointer">Edit</button><br />
                    <span className="text-gray-600 cursor-pointer hover:underline">Add a description</span>
                </div>
                <div className="relative text-gray-700 py-3 border-b border-gray-300 px-5">
                    <div className="flex items-center gap-1"><strong>Managed by</strong><img src="/images/channelInfo/true.svg" alt="" className="w-3.75 h-3.75" /></div>
                    <span className="text-[#1264A3] cursor-pointer hover:underline">{resolvedCreatorName}</span>
                </div>
                <div className="relative space-y-4 text-gray-700 py-3 border-b border-gray-300 px-5">
                    <strong>Created by</strong><br />
                    <span className="text-gray-600 cursor-pointer font-medium hover:underline">{resolvedCreatorName} on {resolvedCreatedDate}</span>
                </div>
                <div className="relative space-y-4 text-gray-700 py-4 border-gray-300 px-5">
                    <button className="text-[#C01343] font-medium hover:underline">Leave channel</button>
                </div>
            </div>
            <div className="rounded-xl mt-4 border-gray-300 border bg-white">
                <div className="relative space-y-4 text-gray-700 py-4 border-gray-300 px-5">
                    <strong>Files</strong><br />
                    <span className="text-gray-800">There aren't any files to see here right now. But there could be - drag and drop any file into the message pane to add it to this conversation.</span>
                </div>
            </div>
            <div className="mt-2 pt-5 pb-28 px-7 text-gray-400 text-[14px]">Channel ID: {channelId}</div>
        </div>
    );
}
