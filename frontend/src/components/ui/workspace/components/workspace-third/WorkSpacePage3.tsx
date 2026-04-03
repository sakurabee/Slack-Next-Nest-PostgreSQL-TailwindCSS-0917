"use client";

import { useState, useEffect } from "react";
import CustomButton from "../channel_button";
import EmailTextarea from "./EmailTextarea";
import GoogleContactsLink from "./GoogleContactsLink";
import CopyInviteButton from "./CopyInviteButton";
import { useRouter } from "next/navigation";
import { api } from "@/services/api";
import { chatPath } from "@/lib/channelSlug";

export default function WorkSpacePage3() {
  const router = useRouter();
  const [emails, setEmails] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [workspaceName, setWorkspaceName] = useState("your");
  const [workspaceId, setWorkspaceId] = useState("");

  useEffect(() => {
    const name = localStorage.getItem("pendingWorkspaceName");
    if (name) setWorkspaceName(name);
    const id = localStorage.getItem("pendingWorkspaceId");
    if (id) setWorkspaceId(id);
  }, []);

  const handleNext = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    setError(null);

    const workspaceId = localStorage.getItem("pendingWorkspaceId");
    if (!workspaceId) {
      router.push("/auth/workspace/name");
      return;
    }

    try {
      if (emails.length > 0) {
        await api.post(`/workspaces/${workspaceId}/invite`, { emails });
      }
      // Navigate to the workspace's first channel (general)
      const channelsRes: any = await api.get(`/workspaces/${workspaceId}/channels`);
      const firstChannel = channelsRes?.channels?.[0];
      const channelId = firstChannel?.id ?? workspaceId;

      // Set workspace context
      localStorage.setItem("currentWorkspaceId", workspaceId);
      localStorage.removeItem("pendingWorkspaceId");
      localStorage.removeItem("pendingWorkspaceName");
      router.push(chatPath(Number(channelId), false));
    } catch (err: any) {
      if (err?.response?.status === 401) {
        router.push("/auth/login");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSkip = async () => {
    if (!workspaceId) {
      router.push(chatPath(1, false));
      return;
    }
    try {
      const channelsRes: any = await api.get(`/workspaces/${workspaceId}/channels`);
      const firstChannel = channelsRes?.channels?.[0];
      const channelId = firstChannel?.id ?? 1;
      localStorage.setItem("currentWorkspaceId", workspaceId);
      localStorage.removeItem("pendingWorkspaceId");
      localStorage.removeItem("pendingWorkspaceName");
      router.push(chatPath(channelId, false));
    } catch {
      router.push(chatPath(1, false));
    }
  };

  // Receive emails from EmailTextarea
  const handleEmailsChange = (updated: string[]) => {
    setEmails(updated);
  };

  return (
    <div className="max-w-full w-full max-h-full bg-[#1d1c1d] flex justify-start">
      <div className="pt-[60px] pl-[60px]">

        <p className="text-[12px] text-white mb-[16px]">Step 3 of 3</p>

        <h1 className="text-[44px] font-bold text-white mb-[12px]">
          Who else is on the{" "}
          <span className="text-[#ffccff]">{workspaceName}</span> team?
        </h1>

        <div className="flex items-center mt-[40px] mb-[28px] justify-between">
          <p className="text-[15px] text-white leading-[1.5] max-w-[640px]">
            Add coworker by email
          </p>
          <GoogleContactsLink />
        </div>

        <div className="mb-[30px] max-w-[50vw]">
          <EmailTextarea onEmailsChange={handleEmailsChange} />
        </div>

        <div className="mb-[32px]">
          <p className="text-[14px] font-semibold text-white mb-[4px]">
            Keep in mind that invitations expire in 30 days. You can always extend that deadline.
          </p>

          {error && <p className="text-red-400 text-sm mt-2 mb-2">{error}</p>}

          <div className="flex gap-[20px] mt-[40px] items-center">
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
            <CopyInviteButton workspaceId={workspaceId} />
            <button
              onClick={handleSkip}
              className="text-white no-underline hover:underline bg-transparent border-none cursor-pointer text-[14px]"
            >
              Skip this step
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
