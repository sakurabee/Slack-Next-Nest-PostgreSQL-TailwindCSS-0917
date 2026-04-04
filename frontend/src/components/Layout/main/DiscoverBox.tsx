"use client";

// DKH
import { Sparkles } from "lucide-react";
// import clsx from "clsx";

type DiscoverBoxProps = {
  width?: string;
  height?: string;
  bgColor?: string;
  title?: string;
  description?: string;
  buttonText?: string;
  buttonIcon?: React.ReactNode;
  buttonBg?: string;
  buttonTextColor?: string;
  image?: string;
  imageSize?:string;
};

export const DiscoverBox = ({
  width = "w-[388px]",
  height = "h-[230px]",
  bgColor,
  title = "Don’t see your workspace?",
  description = "Try signing in with a different email, or create a new workspace.",
  buttonText = "Try another email",
  buttonBg,
  buttonIcon,
  buttonTextColor,
  image,
  imageSize
}: DiscoverBoxProps) => {
  // clsx(width, height, bgColor, )
  return (
    <div
      className={`relative flex flex-col justify-start p-6 align-top mb-2 rounded-2xl shadow-lg z-10 ${bgColor} ${height}`}
    >
      <h3 className="text-[18px] font-bold font-sans mb-2">{title}</h3>

      <p className="text-[15px] text-gray-600 mb-4">
        {description}
      </p>
        <img src={image} alt="" className={`absolute bottom-8 right-3.5 ${imageSize} pointer-events-none block`} />
      <button
        className={`flex items-center gap-2 h-[34px] w-fit px-[11px] ${buttonBg} ${buttonTextColor} text-[15px] border rounded-md cursor-pointer transition-all duration-200 ease-out hover:border-blue-600 hover:shadow-md`}
      >
        {buttonIcon}
        {buttonText}
      </button>
    </div>
  );
};