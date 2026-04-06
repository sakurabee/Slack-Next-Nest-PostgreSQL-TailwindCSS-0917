"use client";

import { useState, useEffect } from "react";
import FormInput from "./FormInput";
import CustomButton from "../channel_button";
import WorkSpaceModal from "./WorkSpaceModal";
import { ProfilePhotoSection } from "./ProfilePhotoSection";
import { useRouter } from "next/navigation";
import { api } from "@/services/api";

export default function WorkSpacePage2() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [profileImageBlob, setProfileImageBlob] = useState<Blob | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem("user") ?? "{}");
      if (user?.name) setDisplayName(user.display_name ?? user.name);
    } catch { }
  }, []);

  const handleSaveImage = async (img: string | null) => {
    setProfileImage(img);
    if (img && img.startsWith("blob:")) {
      try { setProfileImageBlob(await fetch(img).then((r) => r.blob())); }
      catch { setProfileImageBlob(null); }
    } else { setProfileImageBlob(null); }
  };

  const handleNext = async () => {
    if (!displayName.trim() || isSubmitting) return;
    setIsSubmitting(true); setError(null);
    const workspaceId = localStorage.getItem("pendingWorkspaceId");
    if (!workspaceId) { router.push("/auth/workspace/name"); setIsSubmitting(false); return; }
    try {
      const profileRes: any = await api.patch(`/workspaces/${workspaceId}/profile`, { displayName: displayName.trim() });
      if (!profileRes.ok) { setError("Failed to update profile. Please try again."); setIsSubmitting(false); return; }
      if (profileImageBlob) {
        try {
          const formData = new FormData();
          formData.append("avatar", profileImageBlob, "avatar.png");
          const avatarRes: any = await api.patch(`/workspaces/${workspaceId}/avatar`, formData);
          if (avatarRes?.avatarUrl) {
            const user = JSON.parse(localStorage.getItem("user") ?? "{}");
            user.avatar = avatarRes.avatarUrl;
            localStorage.setItem("user", JSON.stringify(user));
          }
        } catch { /* non-fatal */ }
      }
      try {
        const user = JSON.parse(localStorage.getItem("user") ?? "{}");
        user.display_name = displayName.trim();
        localStorage.setItem("user", JSON.stringify(user));
      } catch { }
      router.push("/auth/workspace/member");
    } catch (err: any) {
      if (err?.response?.status === 401) router.push("/auth/login");
      else { setError("Failed to update profile. Please try again."); setIsSubmitting(false); }
    }
  };

  return (
    <div className="h-full w-full pl-[60px] flex justify-start bg-[#1a1d21]">
      <div className="pt-[60px]">
        <p className="text-[12px] text-white mb-[16px]">Step 2 of 3</p>
        <h1 className="text-[44px] font-bold text-white mb-[12px]">What's your name?</h1>
        <p className="text-[15px] text-white leading-[1.5] mb-[28px] max-w-[640px]">
          Adding your name and profile photo helps your teammates recognize and connect with you more easily.
        </p>
        <div className="mb-[36px] max-w-[calc(100vw-400px)]">
          <FormInput value={displayName} onChange={setDisplayName} />
        </div>
        <ProfilePhotoSection profileImage={profileImage} onEditPhoto={() => setIsModalOpen(true)} />
        {error && <p className="text-red-400 text-sm mb-3">{error}</p>}
        <CustomButton
          label={isSubmitting ? "Saving…" : "Next"}
          showIcon={false}
          bgColor="bg-[#611f69]"
          hoverColor="hover:bg-[#4a154b]"
          activeColor="active:bg-[#3d0f3d]"
          textColor="text-white"
          height="h-[36px]"
          paddingX="px-[18px]"
          radius="rounded-[6px]"
          onClick={handleNext}
        />
      </div>
      {isModalOpen && <WorkSpaceModal onClose={() => setIsModalOpen(false)} onSave={handleSaveImage} />}
    </div>
  );
}
