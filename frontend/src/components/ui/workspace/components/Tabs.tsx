import { faL } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";


interface Page {
  pageNav: (v: boolean) => void;
}
export default function Tabs({ pageNav }: Page) {
  const [active, setActive] = useState(true);

  return (
    <div className="flex gap-6 px-6 pt-4 border-b border-[#ccc] mt-[5px] text-[14px]">
      <button className={`tab-btn focus fw-5 h-[36px] cursor-pointer mt-[5px] mr-[10px] ml-[30px] text-[#747474] border-none text-[15px] bg-[#fff] ${active ? "active-tab" : ""}`}
        onClick={() => { pageNav(true); setActive(true) }}
      >
        Workspaces
      </button>

      <button className={`tab-btn focus fw-5 h-[36px] mt-[5px] cursor-pointer text-[#747474] text-[15px] transition bg-[#fff] border-none ${!active ? "active-tab" : ""}`}
        onClick={() => { pageNav(false); setActive(false) }}
      >
        Pending invites
        <span className="bg-[#eabdfb] ml-[8px] p-[13px] text-[#39063a] text-[13px] px-2 py-[2px] rounded-full font-medium">
          2
        </span>
      </button>
    </div >
  );
}