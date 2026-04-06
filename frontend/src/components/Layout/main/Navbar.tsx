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
          <div className="bg-[#481a54] text-white pb-20">
            {/* Navbar */}
            <header className="flex items-center justify-evenly px-6 py-4">
              <div className="flex items-center gap-8">
                <div className="flex items-center gap-2 cursor-pointer font-bold text-lg">
                  <img src="/slack-salesforce-logo-nav-white.png" />
                </div>
                <nav className="hidden md:flex gap-6 text-[15px] font-sans font-bold">

                  <span className="hover:underline cursor-pointer hover:animate-pulse">
                    Features ⌵
                  </span>
                  <span className="hover:underline cursor-pointer hover:animate-pulse">
                    Solutions ⌵
                  </span>
                  <span className="hover:underline cursor-pointer hover:animate-pulse">
                    Enterprise
                  </span>
                  <span className="hover:underline cursor-pointer hover:animate-pulse">
                    Resources ⌵
                  </span>
                  <span className="hover:underline cursor-pointer hover:animate-pulse">
                    Pricing
                  </span>
                </nav>
              </div>

              <div className="flex items-center cursor-pointer gap-4">
                <FaSearch />
                <button className="hidden md:block border duration-300 border-white cursor-pointer px-4 py-2 rounded-md transition-all hover:outline-1 hover:border-[#ffffff] hover:text-[#fffffa]">
                  TALK TO SALES
                </button>
                <button
                  onClick={handleCreateWorkspace}
                  className="bg-white text-[#481a54] border-[#481a54] px-4 py-2 rounded-md cursor-pointer hover:bg-gray-200 transition  hover:outline-2 hover:border-[#ffffff]"
                >
                  CREATE A NEW WORKSPACE
                </button>
              </div>
            </header>

            {/* Hero */}
            <section className="text-center mt-12 px-4">
              <h1 className="font-sans text-4xl md:text-5xl font-bold flex items-center justify-center gap-2">
                Welcome back
                <span className="inline-block">
                  <img src="/waving-hand.gif" />
                </span>
              </h1>
              <p className="mt-3 text-md md:text-lg text-gray-200">
                Choose a workspace to get started.
              </p>
            </section>
          </div>
        </div>
        <div className="clip-path absolute top-[29s0px] h-[190px] bg-[#481a54] z-0"></div>
      </header>
    </>
  );
};
