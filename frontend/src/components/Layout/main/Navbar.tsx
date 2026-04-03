"use client";

// DKH

import { FaSearch } from "react-icons/fa";
import { useRouter } from "next/navigation";

export const Navbar = () => {
  const router = useRouter();

  const handleCreateWorkspace = () => {
    const hasEmail = localStorage.getItem("slack-daik.com");
    if (hasEmail) {
      router.push("/auth/workspace/name");
    } else {
      router.push("/auth/register");
    }
  };

  return (
    <>
      <header>
        <div className=" bg-white text-black">
          {/* Top Purple Section */}
          <div className="bg-[#4A154B] text-white pb-20">
            {/* Navbar */}
            <header className="flex items-center justify-evenly px-6 py-4">
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2 cursor-pointer font-bold text-lg">
                  <img src="/slack-salesforce-logo-nav-white.png" />
                </div>
                <nav className="hidden md:flex gap-6 text-[15px] font-sans font-bold">

                  <span className="hover:underline cursor-pointer">
                    Features⌵
                  </span>
                  <span className="hover:underline cursor-pointer">
                    Solutions⌵
                  </span>
                  <span className="hover:underline cursor-pointer">
                    Enterprise
                  </span>
                  <span className="hover:underline cursor-pointer">
                    Resources⌵
                  </span>
                  <span className="hover:underline cursor-pointer">
                    Pricing
                  </span>
                </nav>
              </div>

              <div className="flex items-center cursor-pointer gap-4">
                <FaSearch />
                <button className="hidden md:block border transition duration-500 border-white cursor-pointer px-4 py-2 rounded-md hover:bg-white hover:text-[#4A154B]">
                  TALK TO SALES
                </button>
                <button
                  onClick={handleCreateWorkspace}
                  className="bg-white text-[#4A154B] px-4 py-2 rounded-md cursor-pointer hover:bg-gray-200 transition"
                >
                  CREATE A NEW WORKSPACE
                </button>
              </div>
            </header>

            {/* Hero */}
            <section className="text-center mt-12 px-4">
              <h1 className="text-4xl md:text-5xl font-bold flex items-center justify-center gap-2">
                Welcome back
                <span className="inline-block animate-bounce">
                  <img src="/waving-hand.gif" />
                </span>
                <span className="relative inline-block">
                  <span className="absolute -top-2 -right-2 w-2 h-2 bg-yellow-300 rounded-full animate-ping"></span>
                  <span className="absolute -bottom-1 -left-1 w-1.5 h-1.5 bg-yellow-200 rounded-full animate-ping delay-200"></span>
                </span>
              </h1>
              <p className="mt-3 text-sm md:text-base text-gray-200">
                Choose a workspace to get started.
              </p>
            </section>
          </div>
        </div>
        <div className="clip-path absolute top-[29s0px] h-[190px] bg-[#4A154B] z-0"></div>
      </header>
    </>
  );
};
