"use client";

import { ReactNode } from "react";
import { Button } from "@/components/ui/Admin/Element/Button";

type AdminHeaderProps = {
  title: string;
  description?: string;
  linkText?: string;
  onLinkClick?: () => void;
  bgColor?: string;
  buttonLabel?: string;
  buttonIcon?: ReactNode;
  buttonShow?: boolean;
  onButtonClick?: () => void;
};

export function AdminHeader({
  title,
  description,
  linkText,
  onLinkClick,
  bgColor,
  buttonLabel,
  buttonIcon,
  buttonShow = true,
  onButtonClick,
}: AdminHeaderProps) {
  return (
    <div className={`w-full ${bgColor} px-6 py-4 flex items-center justify-between`}>

      {/* Left */}
      <div className="max-w-[70%]">
        <h1 className="text-3xl font-sans font-bold text-gray-800">
          {title}
        </h1>

        <p className=" text-[15px]  max-w-160 text-gray-800 mt-2 leading-relaxed">
          {description}{" "}
          {linkText && (
            <label
              onClick={onLinkClick}
              className="text-[#1264A3] hover:underline hover:cursor-pointer ml-1"
            >
              {linkText}
            </label>
          )}
        </p>
      </div>

      {/* Right */}
      {buttonShow &&
        <Button icon={buttonIcon} onClick={onButtonClick}>
          {buttonLabel}
        </Button>}
    </div>
  );
}
