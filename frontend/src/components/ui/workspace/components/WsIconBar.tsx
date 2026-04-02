'use client'

import MenuIcon from './MenuIcon';
import {
    faHome,
    faComments,
    faCopy,
    faBell,
    faBookmark,
} from '@fortawesome/free-regular-svg-icons';
import { faEllipsis, faL, faPlus, } from '@fortawesome/free-solid-svg-icons';
import { useState } from 'react';
import { useRouter } from 'next/navigation';



export default function WsIconBar() {

    const [home, setHome] = useState(false)
    const [comments, setComments] = useState(false)
    const [copy, setCopy] = useState(false)
    const [bell, setBell] = useState(false)
    const [bookmark, setBookmark] = useState(false)
    const [ellipsis, setEllipsis] = useState(false)
    const router = useRouter()

    const move = (e: any) => {
        setHome(false)
        setComments(false)
        setCopy(false)
        setBell(false)
        setBookmark(false)
        setEllipsis(false)

        if (e == "Home") {
            setHome(true)
            router.push("/dashboard")
        }
        if (e == "DMs") {
            setComments(true)
            router.push("/dms")
        }
        if (e == "Activity") {
            setBell(true)
        }

        if (e == "Files") {
            setCopy(true)
            router.push("/files")
        }

        if (e == "Later") {
            setBookmark(true)
        }
        if (e == "More") {
            setEllipsis(true)
        }
    }

    return (
        <>
            <aside className="font min-w-[70px] w-[76px]  flex flex-col bg-[#3a103e] items-center text-[#fff] pt-[10px] pb-[30px] justify-between">
                <div className='flex flex-col gap-[15px] items-center'>
                    <div className="text-center text-[20px] font-bold content-center w-[36px] h-[36px] bg-[#857688] cursor-pointer rounded-[10px] text-[#25192c]">
                        <span>2M</span>
                    </div>
                    <div >
                        <MenuIcon iconName={home ? faHome : faHome} text="Home" class={`text-center font-bold content-center w-[36px] h-[36px] hover:bg-[#58335d] rounded-[10px] text-[#b7a8b9] ${home ? "bg-[#58335d] text-[#000000]" : "text-[#b7a8b9] hover:bg-[#58335d]"}`} />
                    </div>
                    <div >
                        <MenuIcon iconName={faComments} text="DMs" class={`text-center font-bold content-center w-[36px] h-[36px] hover:bg-[#58335d] rounded-[10px] text-[#b7a8b9] ${comments ? "bg-[#58335d] text-[#000000]" : "text-[#b7a8b9] hover:bg-[#58335d]"}`} />
                    </div>
                    <div>
                        <MenuIcon iconName={faBell} text="Activity" class={`text-center font-bold content-center w-[36px] h-[36px] hover:bg-[#58335d] rounded-[10px] text-[#b7a8b9] ${bell ? "bg-[#58335d] text-[#000000]" : "text-[#b7a8b9] hover:bg-[#58335d]"}`} />
                    </div>
                    <div>
                        <MenuIcon iconName={faCopy} text="Files" class={`text-center font-bold content-center w-[36px] h-[36px] hover:bg-[#58335d] rounded-[10px] text-[#b7a8b9] ${copy ? "bg-[#58335d] text-[#000000]" : "text-[#b7a8b9] hover:bg-[#58335d]"}`} />
                    </div>
                    <div>
                        <MenuIcon iconName={faBookmark} text="Later" class={`text-center font-bold content-center w-[36px] h-[36px] hover:bg-[#58335d] rounded-[10px] text-[#b7a8b9] ${bookmark ? "bg-[#58335d] text-[#000000]" : "text-[#b7a8b9] hover:bg-[#58335d]"}`} />
                    </div>
                    <div>
                        <MenuIcon iconName={faEllipsis} text="More" class={`text-center font-bold content-center w-[36px] h-[36px] hover:bg-[#58335d] rounded-[10px] text-[#b7a8b9] ${ellipsis ? "bg-[#58335d] text-[#000000]" : "text-[#b7a8b9] hover:bg-[#58335d]"}`} />
                    </div>
                </div>
            </aside>
        </>
    );
}