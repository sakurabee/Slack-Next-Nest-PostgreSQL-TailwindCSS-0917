"use client";
import { Sparkles } from 'lucide-react';

interface TemplateSidebarProps {
    workspaceName: string;
}

export function TemplateSidebar({ workspaceName }: TemplateSidebarProps) {
    return (
        <>
            <div className="lg-3 p-[30px] pr-[15px] flex mb-[20px] justify-between">
                <div className="gap-[30px]">
                    <p className="text-[20px] pr-[15px] pb-[5px] fw-6">Get started with a template.</p>
                    <p className="text-[17px] text-[#454447] pb-[18px]">Kickstart projects with one click.</p>
                    <button className="bg-inherit bt-rd-2 border-[#aaa] border-[1px] p-[10px] text-[15px] fw-6">Browse templates</button>
                </div>
                <div>
                    <img src="/workspace-file.png" alt="This is a file." className="" width={"90px"} />
                </div>

            </div>
        </>
    );
}
export function TemplateSidebar1({ workspaceName }: TemplateSidebarProps) {
    return (
        <>
            <div className="lg-3 p-[30px] pr-[15px] flex mb-[20px] justify-between">
                <div className="gap-[30px]">
                    <p className="text-[20px] pr-[15px] pb-[5px] fw-6">Supercharge with AI.</p>
                    <p className="text-[17px] text-[#454447] pb-[18px]">Explore AI features in your plan.</p>
                    <button className="bg-inherit bt-rd-2 border-[#aaa] border-[1px] p-[10px] text-[15px] fw-6">See features</button>
                </div>
                <div>
                    <img src="/workspace-star.png" alt="This is a file." className="" width={"90px"} />
                </div>

            </div>
        </>
    );
}
