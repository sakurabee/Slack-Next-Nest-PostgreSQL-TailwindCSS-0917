"use client";

// RJC

import { Tabs } from "./DirectoriesHeaderBar/Taps";
import { TabsTrigger } from "./DirectoriesHeaderBar/TapsTrigger";

export default function DirectoriesHeader() {
  return (
    <Tabs defaultValue="people">
      <p className="font-bold text-[18px] pb-5 px-37.5">
        Directories
      </p>

      <div className="flex items-center border-b border-gray-300 gap-4 px-37.5">
        <TabsTrigger value="people">People</TabsTrigger>
        <TabsTrigger value="channel">Channels</TabsTrigger>
        <TabsTrigger value="groups">User Groups</TabsTrigger>
        <TabsTrigger value="external">External</TabsTrigger>
        <TabsTrigger value="invitation">Invitations</TabsTrigger>
      </div>
    </Tabs>
  );
}