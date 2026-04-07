"use client";

// DKH

import { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { api } from "@/services/api";
import { chatPath } from "@/lib/channelSlug";
import { MemberAvatars, WorkspaceMember, avatarUrl } from "./WorkspaceCard/MemberAvatars";

interface Workspace {
  id: number;
  name: string;
  avatar?: string | null;
  memberCount: number;
  members: WorkspaceMember[];
  creator_email?: string | null;
  creator_name?: string | null;
}

export const WorkspaceCard = () => {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    if (!email) { setLoading(false); return; }
    api.get(`/workspaces?email=${encodeURIComponent(email)}`)
      .then((res) => { if (res.ok) setWorkspaces(res.workspaces ?? []); })
      .catch(() => { }).finally(() => setLoading(false));
  }, []);

  const handleWorkspaceClick = (workspaceId: number) => {

    localStorage.setItem("pendingWorkspaceId", String(workspaceId));
    localStorage.setItem("currentWorkspaceId", String(workspaceId));

    const accessToken = localStorage.getItem("accessToken");

    if (accessToken) {
      api.get(`/workspaces/${workspaceId}/channels`)
        .then((res: any) => {
          const firstChannel = res?.channels?.[0];

          router.push(
            firstChannel?.id
              ? chatPath(firstChannel.id, false)
              : "/auth/login"
          );
        })
        .catch(() => {
          router.push("/auth/login");
        });
    } else {
      router.push("/auth/login");
    }
  };

  return (
    <div className="w-full h-fit py-1 content-start lg:min-w-[821px] md:min-w-[660px] sm:min-w-[450px] max-w-4xl rounded-2xl bg-white shadow-lg overflow-hidden z-10">
      <div className="border-b border-b-gray-300 text-[14px] pt-4 px-6 font-sans">
        <button className="text-sm font-bold font-sans border-[#4A154B] pb-1 cursor-pointer border-b-2 border-b-fuchsia-900">Workspaces</button>
      </div>

      <div className="p-4 shadow-sm">
        <p className="text-sm text-gray-500 pl-2 pb-2 text-[15px] font-bold">Ready to launch</p>

        {loading && <p className="text-sm text-gray-400 pl-2 py-4">Loading workspaces…</p>}
        {!loading && workspaces.length === 0 && <p className="text-sm text-gray-400 pl-2 py-4">No workspaces found for your email.</p>}

        <div className={workspaces.length >= 3 ? "max-h-[240px] overflow-y-auto pr-1" : "min-h-[80px]"}>
          {workspaces.map((ws) => (
            <button key={ws.id} onClick={() => handleWorkspaceClick(ws.id)}
              className="group w-full flex items-center justify-between rounded-xl p-2 hover:bg-gray-100 transition text-left cursor-pointer">
              <div className="flex items-center gap-4">
                {avatarUrl(ws.avatar) ? (
                  <img src={avatarUrl(ws.avatar)!} alt={ws.name} className="w-[52px] h-[52px] rounded-2xl object-cover" />
                ) : (
                  <div className="w-[52px] h-[52px] rounded-2xl bg-gradient-to-br from-yellow-400 to-green-500 flex items-center justify-center text-white text-xl font-bold">
                    {ws.name.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <h4 className="font-bold text-gray-900 text-lg group-hover:text-[#1d6fbd] transition">{ws.name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <MemberAvatars members={ws.members} />
                    <span className="text-sm text-black group-hover:text-[#1d6fbd] transition">
                      {ws.memberCount} member{ws.memberCount !== 1 ? "s" : ""}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg text-gray-700 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-blue-900 transition-all duration-200">Launch</span>
                <FaArrowRight className="text-gray-700 group-hover:text-blue-900 transform group-hover:translate-x-1 transition" />
              </div>
            </button>
          ))}
        </div>

      </div>
      <div className="px-6 py-4 text-sm shadow-lg">
        <a href="/auth/workspace/name" className="block font-sans text-[15px] text-blue-700 hover:underline mb-2">Create a new workspace</a>
        <p className="font-sans text-[15px] text-gray-800">Not seeing your workspace?{" "}<a href="#" className="text-blue-700 text-[15px] hover:underline">Try a different email</a></p>
      </div>
    </div>
  );
};
