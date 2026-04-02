"use client";

import { useState } from "react";
import FormInput from "./FormInput";
import CustomButton from "../channel_button";
import WorkSpaceModal from "./WorkSpaceModal";
import { useRouter } from "next/navigation";

export default function WorkSpacePage2() {
  const router = useRouter();
  const [name, setName] = useState("jeffric1");
  const [isModalOpen, setIsModalOpen] = useState(false); // state
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const pageNation = () => {
    router.push("/auth/third");
  };

  return (
    // <div className="w-[calc(100vw-370px)] max-h-[calc(100vh-100px)] bg-[#f4f5f7]">
    <div className="h-full w-[100%] overflowy-auto  pl-[60px] w- flex justify-start w-full max-w-full bg-[#1a1d21]">
      <div className="pt-[60px] ">

        {/* Step */}
        <p className="text-[12px] text-[#ffff] mb-[16px]">
          Step 2 of 3
        </p>

        {/* Title */}
        <h1 className="text-[44px] font-bold text-[#ffff] mb-[12px]">
          What’s your name?
        </h1>

        {/* Description */}
        <p className="text-[15px] text-[#ffff] leading-[1.5] mb-[28px] max-w-[640px]">
          Adding your name and profile photo helps your teammates recognize and connect with you more easily.
        </p>

        {/* Input */}
        <div className="mb-[36px] max-w-[calc(100vw-400px)]">
          <FormInput value={name} onChange={setName} />
        </div>

        {/* Profile */}
        <div className="mb-[32px]">
          <p className="text-[14px] font-semibold text-[#ffff] mb-[4px]">
            Your profile photo{" "}
            <span className="text-[#ffff] font-normal">(optional)</span>
          </p>

          <p className="text-[13px] text-[#ffff] mb-[16px]">
            Help your teammates know they’re talking to the right person.
          </p>
          {/* Avatar section */}
          <div className="mb-[14px]">
            <div className="w-[96px] h-[96px] bg-[#e8e8e8] rounded-[6px] flex items-center justify-center overflow-hidden ">
              {profileImage ? (
                <img
                  src={profileImage}
                  className="w-full h-full object-cover"
                />
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  className="w-full h-full fill-[#611f69]"
                >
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
            textColor="text-[#ffffff]"
            hoverColor="hover:bg-[#f8f8f8] hover:text-[#2b2a2b]"
            activeColor="active:bg-[#e8e8e8]"
            height="h-[32px]"
            paddingX="px-[12px]"
            radius="rounded-[6px]"
            onClick={() => setIsModalOpen(true)}
          />
        </div>

        {/* ✅ Trigger Modal */}
        <CustomButton
          label="Next"
          showIcon={false}
          bgColor="bg-[#611f69]"
          hoverColor="hover:bg-[#4a154b]"
          activeColor="active:bg-[#3d0f3d]"
          textColor="text-[#ffffff]"
          height="h-[36px]"
          paddingX="px-[18px]"
          radius="rounded-[6px]"
          onClick={pageNation}
          />

      </div>

      {/* ✅ Modal Mount (root-level for proper layering) */}
      {isModalOpen && (
        <WorkSpaceModal
          onClose={() => setIsModalOpen(false)}
          onSave={(img) => setProfileImage(img)}
        />
      )}
    </div>
  );
}
