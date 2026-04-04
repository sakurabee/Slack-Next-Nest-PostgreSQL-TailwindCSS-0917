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

export default function WelcomePage() {
  const [isMenubar, setIsMenubar] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // If user has never registered, redirect to register page
    const registrationToken = localStorage.getItem("slack.com-!@#$%^&*()");
    if (!registrationToken) {
      router.replace("/auth/register");
      return;
    }
    // If user is logged in and has a current workspace, redirect to chat
    const accessToken = localStorage.getItem("accessToken");
    const currentWorkspaceId = localStorage.getItem("currentWorkspaceId");
    if (accessToken && currentWorkspaceId) {
      // Don't auto-redirect — let them pick a workspace
    }
  }, [router]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setIsMenubar(true);
      } else {
        setIsMenubar(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="bg-white min-h-screen">
      <Navbar />

      <div className="w-full max-w-7xl mx-auto px-4 md:px-8 space-y-10">

        {/* Top Section */}
        <div className="flex mb-5 lg:grid-cols-3 gap-6">
          {isMenubar && <MenubarSticky />}

          {/* LEFT */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2.5 mb-4 z-10">
              <LayoutGrid className="w-4 h-4 text-white" />
              <h2 className="text-white text-[16px] font-semibold">
                My workspaces
              </h2>
            </div>
            <WorkspaceCard />

          </div>

          {/* RIGHT */}
          <div className="flex flex-col w-full z-10">
            <div className="flex items-center gap-2.5 mb-4">
              <img src="/ava_road.jpg" alt="avatar" className="w-5 rounded-md" />
              <h2 className="text-white text-[16px] font-semibold">
                My workspaces
              </h2>
            </div>
            <div className="flex flex-col gap-2">
              <DiscoverBox
                title="Your Slack Pro Plan"
                description="See what's included in your plan."
                height="150px"
                buttonText="Learn more"
                bgColor="bg-white"
                buttonBg="bg-[#611f69]"
                buttonTextColor="text-white"
                buttonIcon={<Sparkles size={16} />}
                image="/Invite-small@2x.png"
                imageSize="w-20"
              />

              <DiscoverBox
                title="Get started with a template."
                description="Kickstart projects with one click."
                buttonText="Browse templates"
                height="150px"
                bgColor="bg-white"
                image="/workspace-file.png"
                imageSize="w-20"
              />
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="space-y-4 mt-auto">

          <div className="flex items-center gap-2.5 px-4 py-3 rounded-xl z-10">
            <Sparkles className="w-4 h-4 text-gray-700" />
            <p className="text-xl font-medium text-gray-800">
              Discover more
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <DiscoverBox
              title="Download Slack for Windows"
              description="Stay up to date on notifications."
              buttonText="Download App"
              bgColor="bg-[#f8f8f8]"
              height="230px"
              image="/Download-mobile.png"
              imageSize="w-30"
            />
            <DiscoverBox
              title="Connect your apps."
              description="Choose from over 2,600 apps, or build your own."
              bgColor="bg-[#f8f8f8]"
              buttonText="Browse Apps"
              image="/Settings@2x.png"
              imageSize="w-30"
            />
            <DiscoverBox
              title="Quick start guide to Slack"
              description="Learn the basics of using Slack."
              bgColor="bg-[#f8f8f8]"
              buttonText="Get started"
              image="/Apps@2x.png"
              imageSize="w-30"
            />
          </div>

          <div className="w-full flex flex-col justify-center text-center my-12">
            <h4>Need support?</h4>
            <p>
              Find the help you need in our{" "}
              <a className="text-blue-800 hover:underline mb-2">
                Help Center
              </a>
            </p>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
}