import React from "react";
import { IconType } from "react-icons";

type Props = {
  key:number,
  bgcolor:string,
  title: string;
  description: string;
  icon: IconType;
};

// export interface WeeklyCheckInCardProps {
//   title: string;
//   description: string;
//   icon?: React.ReactNode;
// }

const WeeklyCheckInCard = ({
  key,
  bgcolor,
  title,
  description,
  icon: Icon,
}: Props) => {
  console.log(bgcolor)
  return (
    <div key={key} className="flex flex-col items-start p-4 hover:bg-[var(--dark-background)]  rounded-lg shadow-sm border border-gray-200 max-w-sm transition-shadow cursor-pointer">
      <div className={`flex flex-row items-center text-ellipsis whitespace-nowrap overflow-hidden w-full bg-[${bgcolor}]`}>
        <div className="mr-3 text-green-500 bg-amber-200 p-2"><Icon/></div>
        <h3 className="text-gray-900 font-semibold text-sm">{title}</h3>
      </div>
      <div className="flex flex-row mt-2">
        <p className="text-gray-600 text-sm mt-1">{description}</p>
      </div>
    </div>
  );
};

export default WeeklyCheckInCard;