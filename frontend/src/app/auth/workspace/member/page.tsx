'use client'

import WorkSpacePage3 from "@/components/ui/workspace/components/workspace-third/WorkSpacePage3";
import WsIconBar from "@/components/ui/workspace/components/WsIconBar";
import WsNav from "@/components/ui/workspace/components/WsNav";
import WsSidebar from "@/components/ui/workspace/components/WsSidebar";



function WorkSpaceFirstbar() {

    return (
        <>

            <div className="relative w-full h-full">
                <div className="absolute bg-[#3a103e] w-full h-screen">
                    <WsNav />
                    <div className="flex h-[95.5vh]">
                        <WsIconBar />
                        <div className="flex w-full mb-[5px] mr-[4px] ">
                            <WsSidebar />

                            <WorkSpacePage3 />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default WorkSpaceFirstbar;
