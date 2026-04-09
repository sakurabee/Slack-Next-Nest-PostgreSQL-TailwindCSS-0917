"use client";

import { ReactNode } from "react";
import { Button } from "@/components/ui/Admin/Element/Button";

type AdminHeaderProps = {
  title?: string;
  description?: string;
  linkText?: string;
  bgColor?: string;
  onLinkClick?: () => void;

  buttonLabel?: string; //  optional
  buttonIcon?: ReactNode;
  onButtonClick?: () => void;
};

export function AdminHeader({
  title,
  description,
  linkText,
  bgColor,
  onLinkClick,
  buttonLabel,
  buttonIcon,
  onButtonClick,
}: AdminHeaderProps) {
  return (
    <div className={`w-full ${bgColor} px-6 py-4 flex items-center justify-between`}>
      
      {/* Left */}
      <div className="max-w-[70%]">
        <h1 className="text-3xl font-sans font-bold text-gray-800">
          {title}
        </h1>

        <p className="text-[15px] text-gray-600 mt-2 leading-relaxed">
          {description}{" "}
          {linkText && (
            <button
              onClick={onLinkClick}
              className="text-blue-700 hover:underline hover:cursor-pointer ml-1"
            >
              {linkText}
            </button>
          )}
        </p>
      </div>

      {/* Right */}
      {buttonLabel && <Button icon={buttonIcon} onClick={onButtonClick}>
        {buttonLabel}
      </Button>}
    </div>
  );
}

// --- Usage ----

// import { InviteHeader } from "@/components/InviteHeader";
// import { FiPlus } from "react-icons/fi";

// <InviteHeader
//   title="click me"
//   description="Add teammates to your workspace."
//   linkText="Setup your email domain"
//   buttonLabel="Invite People"
//   buttonIcon={<FiPlus />}
//   onButtonClick={() => console.log("Invite clicked")}
//   onLinkClick={() => console.log("Link clicked")}
// />