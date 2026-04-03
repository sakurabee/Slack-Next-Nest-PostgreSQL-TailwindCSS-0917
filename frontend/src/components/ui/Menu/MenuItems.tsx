"use client";

import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { api } from "@/services/api";
import { resolveMediaUrl } from "@/lib/utils";

type MenuItemsProps = {
  onClose: () => void;
  onProfile: () => void;
};

const MenuItems = ({ onClose, onProfile }: MenuItemsProps) => {
  const router = useRouter();
  const { user, logout, setSessionUser } = useAuth();

  const status = user?.status ?? "online";
  const statusLabel =
    status === "away" ? "Away" : status === "busy" ? "Busy" : status === "offline" ? "Offline" : "Active";
  const headerDotClass =
    status === "away"
      ? "bg-amber-400"
      : status === "busy"
        ? "bg-red-500"
        : status === "offline"
          ? "bg-gray-400"
          : "bg-[#2bac76]";
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [onClose]);

  return (
    <div
      ref={ref}
      className="w-75 bg-white border border-gray-200 rounded-lg shadow-xl py-3 text-[15px] text-[#1d1c1d]"
    >
      <div className="px-4 pb-3 flex items-start gap-3">
        <div className="w-9 h-9 bg-gray-200 rounded-md shrink-0 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolveMediaUrl(user?.avatar ?? undefined) ?? "/sidebar/init-avatar.png"}
            alt=""
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = "/sidebar/init-avatar.png";
            }}
          />
        </div>
        <div className="overflow-hidden min-w-0">
          <div className="font-black text-[15px] leading-tight truncate">
            {user?.display_name || user?.name || "Signed in"}
          </div>
          <div className="flex items-center gap-1.5 text-[13px] text-gray-500 mt-0.5">
            <span className={`w-2 h-2 rounded-full shrink-0 ${headerDotClass}`} />
            {statusLabel}
          </div>
          {user?.email ? (
            <div className="text-[12px] text-gray-500 truncate mt-0.5">{user.email}</div>
          ) : null}
        </div>
      </div>

      <div className="px-4 mb-4">
        <div className="flex items-center gap-2 border border-gray-300 rounded-md px-3 py-1.5 hover:border-gray-400 focus-within:border-blue-500 transition-colors">
          <span className="text-lg opacity-60">☺</span>
          <input
            type="text"
            placeholder="Update your status"
            className="outline-none bg-transparent w-full text-[15px] text-gray-700 placeholder-gray-400"
          />
        </div>
      </div>

      <div className="space-y-[1px]">
        <button
          type="button"
          className="w-full px-5 py-1.5 text-left hover:bg-[#1264a3] hover:text-white group transition-colors"
          onClick={async () => {
            if (user?.id == null) return;
            try {
              await api.patch(`/users/${user.id}`, { status: "away" });
              setSessionUser({ status: "away" });
              onClose();
            } catch (e) {
              console.error(e);
            }
          }}
        >
          Set yourself as <strong>away</strong>
        </button>
        <button className="w-full px-5 py-1.5 text-left hover:bg-[#1264a3] hover:text-white group flex justify-between items-center transition-colors">
          <span>Pause notifications</span>
          <span className="flex items-center gap-1 text-[13px] text-gray-400 group-hover:text-blue-100">
            On <span className="text-[10px] ml-1">{">"}</span>
          </span>
        </button>
      </div>

      <hr className="border-gray-200 my-2" />

      <div className="flex flex-col space-y-[1px]">
        <button
          className="w-full px-5 py-1.5 text-left text-[14px] text-[#1d1c1d] hover:bg-[#1264a3] hover:text-white transition-colors"
          onClick={() => { onProfile(); onClose(); }}
        >
          Profile
        </button>
        <button
          className="w-full px-5 py-1.5 text-left text-[14px] text-[#1d1c1d] hover:bg-[#1264a3] hover:text-white transition-colors"
        >
          Preferences
        </button>
      </div>

      <hr className="border-gray-200 my-2" />

      <button
        type="button"
        className="w-full px-5 py-1.5 text-left text-[14px] text-[#1d1c1d] hover:bg-[#1264a3] hover:text-white transition-colors"
        onClick={() => {
          logout();
          onClose();
          router.push("/auth/login");
        }}
      >
        Sign out
      </button>
    </div>
  );
};

export default MenuItems;
