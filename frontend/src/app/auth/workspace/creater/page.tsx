'use client'

import WorkSpacePage2 from "@/components/ui/workspace/components/workspace-second/WorkSpacePage2";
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

                            <WorkSpacePage2 />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default WorkSpaceFirstbar;
