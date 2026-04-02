"use client";

import { useState } from "react";
import FormInput from "../workspace-second/FormInput";
import CustomButton from "../channel_button";
import WorkSpaceModal from "../workspace-second/WorkSpaceModal";
import EmailTextarea from "./EmailTextarea";
import GoogleContactsLink from "./GoogleContactsLink";
import CopyInviteButton from "./CopyInviteButton";
import { useRouter } from "next/navigation";


export default function WorkSpacePage3() {
  const router = useRouter();
  const [name, setName] = useState("jeffric1");
  const [isModalOpen, setIsModalOpen] = useState(false); // state
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const pageNation = () => {
    router.push("/chat");
  };

  return (
    // <div className="w-[calc(100vw-370px)] max-h-[calc(100vh-100px)] bg-[#f4f5f7]">
    <div className="max-w-[full] w-full max-h-full bg-[#1d1c1d] flex justify-start">
      <div className="pt-[60px] pl-[60px] ">

        {/* Step */}
        <p className="text-[12px] text-[#ffff] mb-[16px]">
          Step 3 of 3
        </p>

        {/* Title */}
        <h1 className="text-[44px] font-bold text-[#ffff] mb-[12px]">
          Who else is on the <span className="text-[#ffccff]">Jhon <br></br> Maker</span> team?
        </h1>

        {/* Description */}
        <div className="flex items-center mt-[40px] mb-[28px] justify-between" >
          <p className="text-[15px] text-[#ffff] leading-[1.5] max-w-[640px]">
            Add coworker by email
          </p>
          <GoogleContactsLink />
        </div>

        {/* Input */}
        <div className="mb-[30px] max-w-[50vw]">
          {/* <FormInput value={name} onChange={setName} /> */}
          <EmailTextarea />
        </div>

        {/* Profile */}
        <div className="mb-[32px]">
          <p className="text-[14px] font-semibold text-[#ffff] mb-[4px]">
            Keep in mind that incitations expire in 30days.You can always extend that deadline.
          </p>

          <div className="flex gap-[20px] mt-[40px] items-center">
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
            <CopyInviteButton />
            <a href="#" className="text-[#ffff] no-underline  hover:underline" >Skip this step</a>

          </div>
        </div>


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