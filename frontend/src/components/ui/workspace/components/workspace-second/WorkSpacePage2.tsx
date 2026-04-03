"use client";

import { useState, useEffect } from "react";
import FormInput from "./FormInput";
import CustomButton from "../channel_button";
import WorkSpaceModal from "./WorkSpaceModal";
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

  // When modal saves an image, store both the preview URL and the blob
  const handleSaveImage = async (img: string | null) => {
    setProfileImage(img);
    if (img && img.startsWith("blob:")) {
      try {
        const blob = await fetch(img).then((r) => r.blob());
        setProfileImageBlob(blob);
      } catch {
        setProfileImageBlob(null);
      }
    } else {
      setProfileImageBlob(null);
    }
  };

  const handleNext = async () => {
    if (!displayName.trim() || isSubmitting) return;
    setIsSubmitting(true);
    setError(null);

    const workspaceId = localStorage.getItem("pendingWorkspaceId");
    if (!workspaceId) {
      router.push("/auth/workspace/name");
      setIsSubmitting(false);
      return;
    }

    try {
      // Update display name via JSON
      const profileRes: any = await api.patch(`/workspaces/${workspaceId}/profile`, {
        displayName: displayName.trim(),
      });

      if (!profileRes.ok) {
        setError("Failed to update profile. Please try again.");
        return;
      }

      // Upload avatar separately if one was chosen
      if (profileImageBlob) {
        try {
          const formData = new FormData();
          formData.append("avatar", profileImageBlob, "avatar.png");
          const avatarRes: any = await api.patch(`/workspaces/${workspaceId}/avatar`, formData);
          // Persist the new avatar URL into localStorage so the auth context picks it up
          if (avatarRes?.avatarUrl) {
            try {
              const user = JSON.parse(localStorage.getItem("user") ?? "{}");
              user.avatar = avatarRes.avatarUrl;
              localStorage.setItem("user", JSON.stringify(user));
            } catch { }
          }
        } catch {
          // Avatar upload failure is non-fatal — continue to next step
        }
      }

      // Update stored user with new display_name
      try {
        const user = JSON.parse(localStorage.getItem("user") ?? "{}");
        user.display_name = displayName.trim();
        localStorage.setItem("user", JSON.stringify(user));
      } catch { }

      // Navigate — keep isSubmitting true so button stays disabled during navigation
      router.push("/auth/workspace/member");
    } catch (err: any) {
      if (err?.response?.status === 401) {
        router.push("/auth/login");
      } else {
        setError("Failed to update profile. Please try again.");
        setIsSubmitting(false);
      }
    }
  };

  return (
    <div className="h-full w-full pl-[60px] flex justify-start bg-[#1a1d21]">
      <div className="pt-[60px]">

        <p className="text-[12px] text-white mb-[16px]">Step 2 of 3</p>

        <h1 className="text-[44px] font-bold text-white mb-[12px]">
          What's your name?
        </h1>

        <p className="text-[15px] text-white leading-[1.5] mb-[28px] max-w-[640px]">
          Adding your name and profile photo helps your teammates recognize and connect with you more easily.
        </p>

        <div className="mb-[36px] max-w-[calc(100vw-400px)]">
          <FormInput value={displayName} onChange={setDisplayName} />
        </div>

        <div className="mb-[32px]">
          <p className="text-[14px] font-semibold text-white mb-[4px]">
            Your profile photo{" "}
            <span className="font-normal">(optional)</span>
          </p>
          <p className="text-[13px] text-white mb-[16px]">
            Help your teammates know they're talking to the right person.
          </p>

          <div className="mb-[14px]">
            <div className="w-[96px] h-[96px] bg-[#e8e8e8] rounded-[6px] flex items-center justify-center overflow-hidden">
              {profileImage ? (
                <img src={profileImage} className="w-full h-full object-cover" alt="profile" />
              ) : (
                <svg viewBox="0 0 24 24" className="w-full h-full fill-[#611f69]">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              )}
            </div>
          </div>

          <CustomButton
            label="Edit Photo"
            showIcon={false}
            bgColor="bg-[#2b2a2b]"
            textColor="text-white"
            hoverColor="hover:bg-[#f8f8f8] hover:text-[#2b2a2b]"
            activeColor="active:bg-[#e8e8e8]"
            height="h-[32px]"
            paddingX="px-[12px]"
            radius="rounded-[6px]"
            onClick={() => setIsModalOpen(true)}
          />
        </div>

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

      {isModalOpen && (
        <WorkSpaceModal
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveImage}
        />
      )}
    </div>
  );
}
