import { ReactNode } from "react";
import BooleanToggle from "./BooleanToggle";

type Props = {
  title: string;
  children: ReactNode;
  checked: string;
};

export default function SectionCard({ title, children, checked }: Props) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 mb-6">

      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
        <h2 className="font-semibold text-2xl">{title}</h2>
        {checked === "on" ? <BooleanToggle checked /> : checked === "off" ? <BooleanToggle /> : <BooleanToggle disabled checked />}
      </div>

      <div className="divide-y">{children}</div>
    </div>
  );
}