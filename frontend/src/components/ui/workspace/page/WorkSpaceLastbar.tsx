'use client'

import IconBar from "@/components/ui/iconbar/components/Iconbar";
import WsNav from "../components/WsNav"
import WsSidebar from "../components/WsSidebar";
import WscontentLast from "../components/WscontentLast";
import WsIconBar from "../components/WsIconBar";

function WorkSpaceLastbar() {

    return (
        <>

            <div className="relative w-full h-full">
                <div className="absolute bg-[#3a103e] w-full h-screen">
                    <WsNav />
                    <div className="flex h-[95.5vh]">
                        <WsIconBar />
                        <div className="flex w-full mb-[5px] mr-[4px] ">
                            <WsSidebar />

                            <WscontentLast />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default WorkSpaceLastbar;
