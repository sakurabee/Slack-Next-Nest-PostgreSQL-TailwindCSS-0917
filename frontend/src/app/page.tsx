'use client'

import Image from "next/image";
import { useRouter } from 'next/navigation'
import { redirect } from "next/navigation";
import { Navbar } from "@/components/Layout/Main/Navbar";

export default function Home() {
  redirect("/chat");
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-fuchsia-500 font-sans ">
      Developing  New Slack
      <Navbar />
    </div>
  );
}
