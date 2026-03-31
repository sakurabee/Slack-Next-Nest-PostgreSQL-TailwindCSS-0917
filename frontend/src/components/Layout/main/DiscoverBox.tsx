"use client";

// DKH

// import clsx from "clsx";

type DiscoverBoxProps = {
  width?: string;
  height?: string;
  bgColor?: string;
  title?: string;
  description?: string;
  buttonText?: string;
};

export const DiscoverBox = ({
  width = "w-[388px]",
  height = "h-[230px]",
  bgColor = "bg-gray-100",
  title = "Don’t see your workspace?",
  description = "Try signing in with a different email, or create a new workspace.",
  buttonText = "Try another email",
}: DiscoverBoxProps) => {
  // clsx(width, height, bgColor, )
  return (
    <div
      className={"flex flex-col justify-start p-6 align-top mb-2 rounded-2xl shadow-2xl z-10"}
    >
      <h3 className="text-[18px] font-bold mb-2">{title}</h3>

      <p className="text-[15px] text-gray-600 mb-4">
        {description}
      </p>

      <button
        className="
          h-[34px] w-fit px-[11px] bg-white text-[15px] border rounded-md cursor-pointer
          transition-all duration-200 ease-out
          hover:border-blue-600 
          hover:text-blue-600
          hover:shadow-md 
        "
      >
        {buttonText}
      </button>
    </div>
  );
};