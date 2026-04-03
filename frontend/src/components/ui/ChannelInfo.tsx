import React, { useState } from 'react';

type Tab = 'About' | 'Members' | 'Tabs' | 'Integrations' | 'Settings';

interface ChannelInfoProps {
    onClose: () => void;
    channelName?: string;
    managedBy?: string;
    createdBy?: string;
    createdDate?: string;
    membersCount?: number;
    channelId?: string;
}

const ChannelInfo: React.FC<ChannelInfoProps> = ({
    onClose,
    channelName = '#general',
    managedBy = 'Midas',
    createdBy = 'Midas',
    createdDate = 'March 18, 2026',
    membersCount = 12,
    channelId = 'C0ALXM15XL7',
}) => {
    const [activeTab, setActiveTab] = useState<Tab>('About');

    return (
        <div className="relative max-w-145 min-h-[87vh] bg-white shadow-lg font-sans">
            {/* Header */}
            <h2 className="text-[22px] text-[#1D1C1D] font-bold pr-19 pt-5 pl-7">{channelName}</h2>
            <button
                onClick={onClose}
                className=" absolute right-5 top-7 text-gray-600 w-6 h-6 text-[18px] font-bold cursor-pointer hover:bg-gray-200 transition"
            >
                ✕
            </button>
            {/* buttons list */}
            <div className='flex gap-2 pt-3 pb-2 pl-7'>

                <div className='flex items-center  gap-1 border border-gray-500 px-2 h-7 cursor-pointer rounded-sm'>
                    <img src="/images/channelInfo/star.svg" alt="" className='w-3.75 h-3.75      text-gray-500' />
                    <img src="/images/channelInfo/downdirection.svg" alt="" className='w-3.75 h-3.75  text-gray-500' />
                </div>
                <div className='flex items-center  gap-1 border border-gray-500 px-2 h-7 rounded-sm text-[13px] cursor-pointer font-bold text-gray-700'>
                    <img src="/images/channelInfo/ring.svg" alt="" className='w-3.75 h-3.75      text-gray-500' />All new posts
                    <img src="/images/channelInfo/downdirection.svg" alt="" className='w-3.75 h-3.75  text-gray-500' />
                </div>
                <div className='flex items-center  gap-1 border border-gray-500 px-3 h-7 rounded-sm text-[13px] cursor-pointer font-bold text-gray-700'>
                    <img src="/images/channelInfo/resiba.svg" alt="" className='w-3.75 h-3.75      text-gray-500' />Huddle
                </div>

            </div>
            {/* Tabs */}
            <div className="pl-5 ">
                {(['About', 'Members', 'Tabs', 'Integrations', 'Settings'] as Tab[]).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`py-2 mr-5 ml-2 cursor-pointer hover:border-b-2 hover:border-blue-200 text-sm font-medium text-center ${activeTab === tab ? 'border-b-2 border-blue-600'  : 'text-gray-600' 
                            }`}
                    >
                        {tab}{tab === 'Members' ? ` ${membersCount}` : ''}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className='py-4 px-7 bg-gray-100'>
                {activeTab === 'About' && (
                    <div>
                        <div className="rounded-xl border-gray-300 border bg-white">
                            <div className='relative space-y-4 text-gray-700 py-3  border-b border-gray-300  px-5'>
                                <strong >Topic</strong>{' '}
                                <button className=" absolute right-5 text-[15px] text-[#1264A3] font-medium hover:underline cursor-pointer">Edit
                                </button><br />
                                <span className="text-gray-600 cursor-pointer hover:underline">Add a topic</span>
                            </div>
                            <div className='relative space-y-4 text-gray-700 py-3  border-b border-gray-300  px-5'>
                                <strong >Description</strong>{' '}
                                <button className=" absolute right-5 text-[15px] text-[#1264A3] font-medium hover:underline cursor-pointer">Edit
                                </button><br />
                                <span className="text-gray-600 cursor-pointer hover:underline">Add a description</span>
                            </div>
                            <div className='relative text-gray-700 py-3  border-b border-gray-300  px-5'>
                                <div className='flex items-center gap-1'>
                                    <strong >Managed by</strong>{' '}<br />
                                    <img src="/images/channelInfo/true.svg" alt="" className='w-3.75 h-3.75      text-gray-500' />
                                </div>
                                <span className="text-blue-600 cursor-pointer hover:underline">{managedBy}</span>
                            </div>
                            <div className='relative space-y-4 text-gray-700 py-3  border-b border-gray-300  px-5'>
                                <strong >Created by</strong>{' '}<br />
                                <span className="text-gray-600 cursor-pointer font-medium hover:underline">{createdBy} on {createdDate}</span>
                            </div>
                            <div className='relative space-y-4 text-gray-700 py-4   border-gray-300  px-5'>
                                <button className="text-red-600 font-medium hover:underline">Leave channel</button>
                            </div>
                        </div>
                        <div className="rounded-xl mt-4 border-gray-300 border bg-white">
                            <div className='relative space-y-4 text-gray-700 py-4  border-gray-300  px-5'>
                                <strong >Files</strong>{' '}<br />
                                <span className="text-gray-800 ">There aren’t any files to see here right now. But there could be - drag and drop any file
                                    into the message pane to add it to this conversation.</span>
                            </div>
                        </div>
                        <div className="mt-2 pt-5 pb-28 px-7 text-gray-400 text-[14px]">Channel ID: {channelId}</div>
                    </div>
                )}

                {activeTab === 'Members' && (
                    <div className="text-gray-700 text-sm">Member list would appear here.</div>
                )}
                {activeTab === 'Tabs' && (
                    <div className="text-gray-700 text-sm">Additional tabs content here.</div>
                )}
                {activeTab === 'Integrations' && (
                    <div className="text-gray-700 text-sm">Integrations content here.</div>
                )}
                {activeTab === 'Settings' && (
                    <div className="text-gray-700 text-sm">Settings content here.</div>
                )}
            </div>
        </div>
    );
};

export default ChannelInfo;