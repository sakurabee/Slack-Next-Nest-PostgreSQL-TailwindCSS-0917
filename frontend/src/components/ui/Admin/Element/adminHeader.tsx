"use client";

import { Button } from "@/components/ui/Admin/Element/Button";
import { FiPlus } from "react-icons/fi";

export function InviteHeader() {
  return (
    <div className="w-full bg-[#ffffff] px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">
          Invite people
        </h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Add teammates to your workspace.
        </p>
      </div>

      <Button icon={<FiPlus />}>
        Invite People
      </Button>
    </div>
  );
}