'use client'

// @author:Ra IlGwon

import React from 'react'
import { useState } from "react";
import DirectMessageItem from '../DirectMessageItem';
import ChannelDirectEmpty from './ChannelDirectEmpty';

type MessageItem = {
    name: string;
    message: string;
    time: string;
    avatar: string;
    online?: boolean;
    isTyping?: boolean;
};

type ActivityItem = {
    name: string;
    sub: string;
    channel: string;
    preview: string;
    time: string;
    avatar: string;
};

type FileItem = {
    name: string;
    meta: string;
    avatar: string;
    tag?: string;
};

type Props = {
    title?: string;
    variant?: 'dm' | 'activity' | 'files';
    messages?: MessageItem[];
    activityItems?: ActivityItem[];
    fileItems?: FileItem[];
};

const defaultMessages: MessageItem[] = [
    { name: "3-JJS", message: "201436", time: "3:18 AM", avatar: "/avatar1.png", online: true },
    { name: "3-RIG", message: "You: Send me code", time: "3:12 AM", avatar: "/avatar2.png", online: true },
    { name: "3-RGG", message: "yes....", time: "Yesterday", avatar: "/avatar3.png", online: false },
    { name: "3-RGG", message: "yes....", time: "Yesterday", avatar: "/avatar3.png", online: false },
    { name: "3-KJR", message: "You: check your mail", time: "Yesterday", avatar: "/avatar1.png", online: false },
    { name: "3-DKH", message: "You: ...", time: "Tuesday", avatar: "/avatar2.png", online: false },
    { name: "3-RJC", message: "alex28030707@gmail.com", time: "Tuesday", avatar: "/avatar3.png", online: false },
    { name: "3-KCJ", message: "monster0326@hotmail.com", time: "Tuesday", avatar: "/avatar1.png", online: false },
];

const defaultActivityAll: ActivityItem[] = [
    { name: "Midas", sub: "Channel mention in", channel: "#frontend-team", preview: "@channel Add yellow background to your current working component.", time: "33 mins", avatar: "/avatar3.png" },
    { name: "Midas", sub: "Channel mention in", channel: "#frontend-team", preview: "@channel Please update your work status in excel", time: "35 mins", avatar: "/avatar3.png" },
    { name: "Midas", sub: "Channel mention in", channel: "#frontend-team", preview: "@channel...", time: "54 mins", avatar: "/avatar3.png" },
    { name: "Midas", sub: "Channel mention in", channel: "#frontend-team", preview: "@channel...", time: "60 mins", avatar: "/avatar3.png" },
    { name: "Midas", sub: "Channel mention in", channel: "#frontend-team", preview: "@channel Hi, everyone. Today's task is completing story file so that we can check ...", time: "9:37 AM", avatar: "/avatar3.png" },
    { name: "3-JJS", sub: "DM", channel: "", preview: "201436", time: "3:18 AM", avatar: "/avatar1.png" },
];

const defaultActivityDMs: ActivityItem[] = [
    { name: "3-JJS", sub: "DM", channel: "", preview: "201436", time: "3:18 AM", avatar: "/avatar1.png" },
    { name: "3-RGG", sub: "DM", channel: "", preview: "yes....", time: "Yesterday", avatar: "/avatar3.png" },
    { name: "3-RIG", sub: "DM", channel: "", preview: "could not connect server. Could you help me with the database connection?", time: "Yesterday", avatar: "/avatar2.png" },
    { name: "3-KJR", sub: "DM", channel: "", preview: "784469", time: "Yesterday", avatar: "/avatar1.png" },
    { name: "3-RJC", sub: "DM", channel: "", preview: "alex28030707@gmail.com", time: "Tuesday", avatar: "/avatar3.png" },
    { name: "3-KCJ", sub: "DM", channel: "", preview: "monster0326@hotmail.com", time: "Tuesday", avatar: "/avatar1.png" },
];

const defaultFileItems: FileItem[] = [
    { name: "Weekly 1:1", meta: "Updated 7 months ago", avatar: "/avatar3.png", tag: "Template" },
];

const ChannelDirectMessage = ({
    title,
    variant = 'dm',
    messages = defaultMessages,
    activityItems,
    fileItems = defaultFileItems,
}: Props) => {
    const [enabled, setEnabled] = useState(false);
    const [activityTab, setActivityTab] = useState<'all' | 'dms'>('all');

    const resolvedTitle = title ?? (variant === 'activity' ? 'Activity' : variant === 'files' ? 'Files' : 'Direct messages');

    const activityData = activityTab === 'all' ? (activityItems ?? defaultActivityAll) : defaultActivityDMs;

    return (
        <div className='w-[350px] h-[430px] flex-1 overflow-y-hidden overflow-hidden bg-white rounded-xl shadow-xl border border-gray-200'>
            {/* Header */}
            <div
                className="px-4 py-3 border-b border-gray-200 bg-white flex justify-between items-center fixed"
                style={{ zIndex: '100', width: '350px', borderTopLeftRadius: '5px', borderTopRightRadius: '5px' }}
            >
                {variant === 'activity' ? (
                    <div className="flex items-center gap-3 w-full">
                        <h2 className="text-gray-900 font-semibold">{resolvedTitle}</h2>
                        <div className="flex gap-1 text-sm">
                            <button
                                onClick={() => setActivityTab('all')}
                                className={`px-2 py-0.5 rounded ${activityTab === 'all' ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-400 hover:text-gray-700'}`}
                            >All</button>
                            <button
                                onClick={() => setActivityTab('dms')}
                                className={`px-2 py-0.5 rounded ${activityTab === 'dms' ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-400 hover:text-gray-700'}`}
                            >DMs</button>
                        </div>
                        <div className="ml-auto flex items-center gap-2">
                            <span className="text-sm text-gray-500">Unreads</span>
                            <button
                                onClick={() => setEnabled(!enabled)}
                                className={`w-10 h-5 flex items-center rounded-full transition ${enabled ? "bg-purple-500" : "bg-gray-300"}`}
                            >
                                <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition ${enabled ? "translate-x-5" : "translate-x-1"}`} />
                            </button>
                        </div>
                    </div>
                ) : variant === 'files' ? (
                    <div className="flex items-center w-full justify-between">
                        <h2 className="text-gray-900 font-semibold">{resolvedTitle}</h2>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-500">Starred</span>
                            <button
                                onClick={() => setEnabled(!enabled)}
                                className={`w-10 h-5 flex items-center rounded-full transition ${enabled ? "bg-purple-500" : "bg-gray-300"}`}
                            >
                                <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition ${enabled ? "translate-x-5" : "translate-x-1"}`} />
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="flex items-center w-full justify-between">
                        <h2 className="text-gray-900 font-semibold">{resolvedTitle}</h2>
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-500">Unreads</span>
                            <button
                                onClick={() => setEnabled(!enabled)}
                                className={`w-10 h-5 flex items-center rounded-full transition ${enabled ? "bg-purple-500" : "bg-gray-300"}`}
                            >
                                <div className={`w-4 h-4 bg-white rounded-full shadow-md transform transition ${enabled ? "translate-x-5" : "translate-x-1"}`} />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto h-[430px]" style={{ marginTop: '50px' }}>
                {variant === 'activity' ? (
                    <div className="flex flex-col">
                        {activityData.map((item, i) => (
                            <div key={i} className="flex items-start gap-3 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                                <img src={item.avatar} alt={item.name} className="w-8 h-8 rounded-md mt-1" />
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-center">
                                        <p className="text-xs text-gray-500">
                                            {item.name} · {item.sub}{item.channel && <span className="text-purple-600"> {item.channel}</span>}
                                        </p>
                                        <span className="text-xs text-gray-400 shrink-0 ml-2">{item.time}</span>
                                    </div>
                                    <p className="text-sm text-gray-700 truncate">{item.preview}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : variant === 'files' ? (
                    <div className="flex flex-col">
                        {fileItems.map((file, i) => (
                            <div key={i} className="flex items-center gap-3 px-4 py-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                                <img src={file.avatar} alt={file.name} className="w-8 h-8 rounded-md" />
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2">
                                        <p className="text-sm text-gray-900 font-medium">{file.name}</p>
                                        {file.tag && <span className="text-xs bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded">{file.tag}</span>}
                                    </div>
                                    <p className="text-xs text-gray-500">{file.meta}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    enabled ? <ChannelDirectEmpty /> : (
                        <>{messages.map((msg, i) => (
                            <DirectMessageItem key={i} {...msg} />
                        ))}</>
                    )
                )}
            </div>
        </div>
    );
}

export default ChannelDirectMessage
