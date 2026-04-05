"use client";

// DKH

import { useEffect, useState } from "react";
import { FaArrowRight } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { api } from "@/services/api";
import { getHttpOrigin } from "@/config/publicBackend";
import { chatPath } from "@/lib/channelSlug";

interface WorkspaceMember {
  id: number;
  name: string;
  display_name?: string | null;
  avatar?: string | null;
  status: string;
}

interface Workspace {
  id: number;
  name: string;
  avatar?: string | null;
  memberCount: number;
  members: WorkspaceMember[];
  creator_email?: string | null;
  creator_name?: string | null;
}

function avatarUrl(avatar: string | null | undefined): string | null {
  if (!avatar) return null;
  if (avatar.startsWith("http")) return avatar;
  return `${getHttpOrigin()}${avatar}`;
}

function MemberAvatars({ members }: { members: WorkspaceMember[] }) {
  const shown = members.slice(0, 5);
  return (
    <div className="flex items-center">
      {shown.map((m, i) => {
        const src = avatarUrl(m.avatar);
        return src ? (
          <img
            key={m.id}
            src={src}
            alt={m.name}
            title={m.display_name ?? m.name}
            className="w-[26px] h-[26px] rounded-[8px] border-2 border-white object-cover"
            style={{ marginLeft: i === 0 ? 0 : -8 }}
          />
        ) : (
          <div
            key={m.id}
            title={m.display_name ?? m.name}
            className="w-[26px] h-[26px] rounded-[8px] border-2 border-white bg-gradient-to-br from-purple-400 to-blue-400 flex items-center justify-center text-white text-[10px] font-bold"
            style={{ marginLeft: i === 0 ? 0 : -8 }}
          >
            {(m.display_name ?? m.name).charAt(0).toUpperCase()}
          </div>
        );
      })}
    </div>
  );
}

export const WorkspaceCard = () => {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    if (!email) {
      setLoading(false);
      return;
    }
    api
      .get(`/workspaces?email=${encodeURIComponent(email)}`)
      .then((res) => {
        if (res.ok) setWorkspaces(res.workspaces ?? []);
      })
      .catch(() => { })
      .finally(() => setLoading(false));
  }, []);

  const handleWorkspaceClick = (workspaceId: number) => {
    // Store the target workspace so login can redirect there
    localStorage.setItem("pendingWorkspaceId", String(workspaceId));
    localStorage.setItem("currentWorkspaceId", String(workspaceId));
    const accessToken = localStorage.getItem("accessToken");
    if (accessToken) {
      // Already logged in — fetch first channel and go directly
      import("@/services/api").then(({ api }) => {
        api.get(`/workspaces/${workspaceId}/channels`)
          .then((res: any) => {
            const firstChannel = res?.channels?.[0];
            if (firstChannel?.id) {
              router.push(chatPath(firstChannel.id, false));
            } else {
              router.push("/auth/login");
            }
          })
          .catch(() => router.push("/auth/login"));
      });
    } else {
      router.push("/auth/login");
    }
  };

  return (
    <div className="w-full h-fit content-start min-w-[821px] max-w-4xl rounded-2xl bg-white shadow-lg overflow-hidden z-10">
      {/* Header */}
      <div className="border-b border-b-gray-300 text-[14px] pt-4 px-6 font-sans">
        <button className="text-sm font-semibold border-[#4A154B] pb-1 cursor-pointer border-b-2 border-b-fuchsia-900">
          Workspaces
        </button>
      </div>

      {/* Body */}
      <div className="p-4 shadow-sm">
        <p className="text-sm text-gray-500 pl-2 pb-2 text-[15px] font-bold">
          Ready to launch
        </p>

        {loading && (
          <p className="text-sm text-gray-400 pl-2 py-4">Loading workspaces…</p>
        )}

        {!loading && workspaces.length === 0 && (
          <p className="text-sm text-gray-400 pl-2 py-4">
            No workspaces found for your email.
          </p>
        )}

        <div className={workspaces.length >= 3 ? "max-h-[240px] overflow-y-auto pr-1" : "min-h-[80px]"}>
          {workspaces.map((ws) => (
            <button
              key={ws.id}
              onClick={() => handleWorkspaceClick(ws.id)}
              className="group w-full flex items-center justify-between rounded-xl p-2 hover:bg-gray-100 transition text-left cursor-pointer"
            >
              <div className="flex items-center gap-4">
                {/* Workspace avatar */}
                {avatarUrl(ws.avatar) ? (
                  <img
                    src={avatarUrl(ws.avatar)!}
                    alt={ws.name}
                    className="w-[52px] h-[52px] rounded-2xl object-cover"
                  />
                ) : (
                  <div className="w-[52px] h-[52px] rounded-2xl bg-gradient-to-br from-yellow-400 to-green-500 flex items-center justify-center text-white text-xl font-bold">
                    {ws.name.charAt(0).toUpperCase()}
                  </div>
                )}

                {/* Workspace info */}
                <div>
                  <h4 className="font-semibold text-gray-900 text-lg group-hover:text-blue-900 transition">
                    {ws.name}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <MemberAvatars members={ws.members} />
                    <span className="text-sm text-black group-hover:text-blue-900 transition">
                      {ws.memberCount} member{ws.memberCount !== 1 ? "s" : ""}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right side */}
              <div className="flex items-center gap-2">
                <span className="text-lg text-gray-700 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:text-blue-900 transition-all duration-200">
                  Launch
                </span>
                <FaArrowRight className="text-gray-700 group-hover:text-blue-900 transform group-hover:translate-x-1 transition" />
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 text-sm">
          <a href="/auth/workspace/name" className="block text-blue-800 hover:underline mb-2">
            Create a new workspace
          </a>
          <p className="text-gray-600">
            Not seeing your workspace?{" "}
            <a href="#" className="text-blue-800 hover:underline">
              Try a different email
            </a>
          </p>
        </div>
      </div>

      {/* Footer */}
    </div>
  );
};
