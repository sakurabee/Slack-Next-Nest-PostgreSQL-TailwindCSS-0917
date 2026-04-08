"use client";

// DKH

import { useState, useEffect } from "react";
import { Navbar } from "@/components/Layout/main/Navbar";
import { MenubarSticky } from "@/components/Layout/main/MenubarSticky";
import { WorkspaceCard } from "@/components/Layout/main/WorkspaceCard";
import { DiscoverBox } from "@/components/Layout/main/DiscoverBox";
import { Footer } from "@/components/Layout/main/Footer";
import { LayoutGrid, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { AuthDiscoverSection } from "./AuthDiscoverSection";
import { useRouteLoading } from "@/providers/routeLoadingProvider";
import Button from "@/components/ui/Admin/Button";

export default function WelcomePage() {
  const [isMenubar, setIsMenubar] = useState(false);
  const router = useRouter();
  const { stopLoading } = useRouteLoading();

  useEffect(() => {
    const registrationToken = localStorage.getItem("slack.com-!@#$%^&*()");
    stopLoading()
    if (!registrationToken) { router.replace("/auth/register"); return; }
  }, [router]);

  useEffect(() => {
    const handleScroll = () => setIsMenubar(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const onclick = () =>{
    console.log("This is onClick event");
    
  }

  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-10">
        {/* Top Section */}
        <div className="flex mb-5 lg:grid-cols-3 gap-6 ">
          {isMenubar && <MenubarSticky />}
          {/* LEFT */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2.5 mb-4 z-10">
              <LayoutGrid className="w-4 h-4 text-white" />
              <h2 className="text-white text-[16px] font-semibold">My workspaces</h2>
            </div>
            <WorkspaceCard />
          </div>
          {/* RIGHT */}
          <div className="flex flex-col w-full z-10">
            <div className="flex items-center gap-2.5 mb-4">
              <img src="/ava_road.jpg" alt="avatar" className="w-5 rounded-md" />
              <h2 className="text-white text-[16px] font-semibold">My workspaces</h2>
            </div>
            <div className="flex flex-col gap-2">
              <DiscoverBox title="Your Slack Pro Plan" description="See what's included in your plan." height="150px" buttonText="Learn more" bgColor="bg-white" buttonBg="bg-[#611f69]" buttonTextColor="text-white" buttonIcon={<Sparkles size={16} />} image="/Invite-small@2x.png" imageSize="w-20" />
              <DiscoverBox title="Get started with a template." description="Kickstart projects with one click." buttonText="Browse templates" height="150px" bgColor="bg-white" image="/workspace-file.png" imageSize="w-20" />
            </div>
            {/* <Button title="This" onClick={onclick()}/> */}
          </div>
        </div>
        {/* Bottom Section */}
        <AuthDiscoverSection />
      </div>
      <Footer />
    </div>
  );
}
