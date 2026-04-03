"use client";

import { Search, Hash } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function NavBar() {
    const router = useRouter();
    const pageNation = () => {
        router.push("/auth/workspace/name");
    }
    return (
        <header className="w-full pt-[10px]  bg-[#481a54] text-[#fff]">
            <div className="mx-auto">
                <div className="flex h-[80px] p-[8px] justify-evenly">
                    <div className="flex items-center gap-[38px]">
                        <div className="flex items-center p-[5px] loo">
                            <img src="/slack-logo.png" alt="This is slack-logo" className='w-[110px]' />
                        </div>
                        <nav className="nav flex items-center gap-[12px]">
                            <button className="bg-inherit fw-6 text-[17px]  border-none text-[#fff]">Features ⌵</button>
                            <button className="bg-inherit fw-6 text-[17px]  border-none text-[#fff] hover:opacity-80 transition-opacity">Solutions ⌵</button>
                            <button className="bg-inherit fw-6 text-[17px]  border-none text-[#fff] hover:opacity-80 transition-opacity">Enterprise</button>
                            <button className="bg-inherit fw-6 text-[17px]  border-none text-[#fff] hover:opacity-80 transition-opacity">Resources ⌵</button>
                            <button className="bg-inherit fw-6 text-[17px]  border-none text-[#fff] hover:opacity-80 transition-opacity">Pricing</button>
                        </nav>
                    </div>
                    <div className="flex items-center gap-[20px]">
                        <button className="p-2 bg-inherit border-none text-[#fff] hover:bg-white/10 rounded transition-colors">
                            <Search className="w-5 h-5" />
                        </button>
                        <button className="p-[13px] workspace-bt2 tts bt-rd-2 fw-6 bg-inherit text-[15px] border-[#fff] text-[#fff]">
                            TALK TO SALES
                        </button>
                        <button onClick={pageNation} className="p-[13px] bt-rd-2 py-2 lt-6 bg-[white] workspace-bt1 border-none fw-6 text-[15px] text-[#611f69]">
                            CREATE A NEW WORKSPACE
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
}
