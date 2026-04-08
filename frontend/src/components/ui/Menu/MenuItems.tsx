"use client";

import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/services/api";
import { UserStatusHeader } from "./MenuItems/UserStatusHeader";

type Props = { onClose: () => void; onProfile: () => void };

const MenuItems = ({ onClose, onProfile }: Props) => {
  const router = useRouter();
  const { user, logout, setSessionUser } = useAuth();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) onClose(); };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  return (
    <div ref={ref} className="w-70 bg-white border border-gray-200 rounded-lg shadow-xl py-3 text-[15px] text-[#1d1c1d]">
      <UserStatusHeader user={user} />
      <div className="px-4 mb-1">
        <div className="flex items-center gap-2 border border-gray-500 rounded-md px-1 hover:border-gray-400 focus-within:border-blue-500 transition-colors">
          <span className="text-2xl opacity-100">☺</span>
          <input type="text" placeholder="Update your status" className="outline-none bg-transparent w-full text-sm text-gray-700 placeholder-gray-500" />
        </div>
      </div>
      <div className="gap-1 text-sm font-sans">
        <button type="button" className="w-full py-1 px-5 text-left hover:bg-[#1264a3] hover:text-white group transition-colors text-sm cursor-pointer"
          onClick={async () => {
            if (user?.id == null) return;
            try { await api.patch(`/users/${user.id}`, { status: "away" }); setSessionUser({ status: "away" }); onClose(); }
            catch (e) { console.error(e); }
          }}>
          Set yourself as <strong>away</strong>
        </button>
        <button className="w-full px-5 text-left pb-1 hover:bg-[#1264a3] hover:text-white group flex justify-between items-center transition-colors cursor-pointer">
          <span>Pause notifications</span>
          <span className="flex items-center gap-1 text-[13px] text-gray-400 group-hover:text-blue-100">On <span className="text-[10px] ml-1">{">"}</span></span>
        </button>
      </div>
      <hr className="border-gray-200 my-2" />
      <div className="flex flex-col font-sans">
        <button className="w-full px-5 text-left text-[14px] text-[#1d1c1d] hover:bg-[#1264a3] hover:text-white transition-colors cursor-pointer" onClick={() => { onProfile(); onClose(); }}>Profile</button>
        <button className="w-full px-5 py-1 text-left text-[14px] text-[#1d1c1d] hover:bg-[#1264a3] hover:text-white transition-colors cursor-pointer">Preferences</button>
      </div>
      <hr className="border-gray-200 my-1" />
      <button type="button" className="font-sans w-full px-5 pt-1 text-left text-[14px] text-[#1d1c1d] hover:bg-[#1264a3] hover:text-white transition-colors cursor-pointer" onClick={() => { logout(); onClose(); router.push("/auth"); }}>Sign out</button>
    </div>
  );
};

export default MenuItems;