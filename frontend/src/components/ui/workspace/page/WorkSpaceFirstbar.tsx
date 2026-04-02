'use client'

// import IconBar from "@/components/ui/iconbar/components/Iconbar";
import WsNav from "../components/WsNav";
import WsSidebar from "../components/WsSidebar";
import WscontentFirst from "../components/WscontentFirst";
import WsIconBar from "../components/WsIconBar";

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

                            <WscontentFirst />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default WorkSpaceFirstbar;
