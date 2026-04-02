"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import FormInput from "@/components/ui/workspace/components/workspace-second/FormInput";
import CustomButton from "./channel_button";
import { api } from "@/services/api";


export default function WorkspaceNameStep() {
  const [name, setName] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const isValid = name.trim().length > 2;

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleNext = async () => {
    if (!isValid || isCreating) return;
    setIsCreating(true);
    setError(null);
    try {
      const res: any = await api.post("/workspaces", { name: name.trim() });
      if (res.ok && res.workspace) {
        // Store the new workspace id so we can redirect after login
        localStorage.setItem("pendingWorkspaceId", String(res.workspace.id));
        router.push("/auth/second");
      } else {
        setError("Failed to create workspace. Please try again.");
      }
    } catch (err: any) {
      const status = err?.response?.status;
      if (status === 401) {
        // Not logged in — go to login first, then come back
        router.push("/auth/login");
      } else {
        setError("Failed to create workspace. Please try again.");
      }
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div className=" bg-[#1a1d21] overflow-[hidden] border-none" >
      <div className="w-full
         max-w-[705px] 
         p-[64px]
         height-[100%]
         display-[flex]
         text-[15px]
         ">

        {/* Step */}
        <p className="text-[13px] text-[#cecfd0] mb-6 mb-[14px]">
          Step 1 of 3
        </p>

        {/* Title */}
        <h2 className="
          text-[48px]
          leading-[52px]
          font-[48px]
          tracking-[-0.5px]
          text-[#f8f8f8]
          mb-[16px]
          max-w-[632px]
         
        ">
          What do you want to call your Slack workspace?
        </h2>

        {/* Description */}
        <p className="
          text-[15px]
          text-[#cecfd0]
          leading-[24px]
          mb-8
          mb-[28px]
          max-w-[632px]
        ">
          Choose something that your team will recognize, like the name of your company or team.
        </p>
        <div className="h-[23px] mb-[36px] max-w-[calc(100vw-400px)]">
          <FormInput placeholder="Ex: Acme Marketing or Acme Co" value={name} onChange={setName} />
        </div>

        {error && (
          <p className="text-red-400 text-sm mb-3">{error}</p>
        )}

        <button
          onClick={handleNext}
          disabled={!isValid || isCreating}
          className={`
            p-[0 12px 1]
            h-[36px]
            display-[block]
            h-[44px]
            mt-[28px]
            px-[20px]
            rounded-[6px]
            text-[15px]
            font-[600]
            text-[rgba(var(--sk_primary_foreground,29,28,29),.75)]
            min-w-[122px]
            border-[0px]

            transition-all duration-150 ease-out

            ${isValid && !isCreating
              ? "bg-[#4a154b] text-[#1D1C1D] hover:bg-[#611f69] cursor-pointer active:scale-[0.97]"
              : "bg-[#E8E8E8] text-[#A0A0A0] cursor-not-allowed"
            }
          `}
        >
          {isCreating ? "Creating…" : "Next"}
        </button>

      </div>
    </div>
  );
}