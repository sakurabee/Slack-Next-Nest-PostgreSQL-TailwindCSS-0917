import { ReactNode } from "react";
import BooleanToggle from "./BooleanToggle";

type Props = {
  title: string;
  children: ReactNode;
};

export default function SectionCard({ title, children }: Props) {
  return (
    <div className="bg-white rounded-lg border mb-6">

      <div className="flex items-center justify-between px-5 py-4 border-b">
        <h2 className="font-semibold">{title}</h2>

        <BooleanToggle/>
      </div>

      <div className="divide-y">{children}</div>
    </div>
  );
}