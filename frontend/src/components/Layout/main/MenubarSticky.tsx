"use client"

// DKH

import React from 'react'
import { FaSearch } from 'react-icons/fa'
import { useRouter } from 'next/navigation'

export const MenubarSticky = () => {
  const router = useRouter()

  const handleCreateWorkspace = () => {
    const hasEmail = localStorage.getItem('slack-daik.com')
    if (hasEmail) {
      router.push('/auth/workspace/name')
    } else {
      router.push('/auth/register')
    }
  }

  return (
    <div className='fixed top-3 shadow-2xl px-8 flex items-center justify-center h-20 w-fit rounded-[80px] bg-white z-30'>
      <header className="flex items-center justify-around gap-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer font-bold text-lg">
            <img src="/slack-salesforce-logo-nav-black.png" />
          </div>
          <nav className="hidden md:flex gap-6 text-sl font-bold">
            {[
              "Features",
              "Solutions",
              "Enterprise",
              "Resources",
              "Pricing",
            ].map((item) => (
              <span key={item} className="hover:underline cursor-pointer">
                {item}
              </span>
            ))}
          </nav>
        </div>

        <div className="flex items-center cursor-pointer gap-4">
          <FaSearch /><button className="hidden md:block border border-[#4A154B] text-[#4A154B] px-4 py-2 rounded-md cursor-pointer transition-all duration-100 hover:outline-2 hover:border-[#611f69] hover:text-[#611f69]">
            TALK TO SALES
          </button>
          <button
            onClick={handleCreateWorkspace}
            className="bg-[#5e195f] text-white px-4 py-2 rounded-md cursor-pointer hover:bg-[#4A154B] transition"
          >
            CREATE A NEW WORKSPACE
          </button>
        </div>
      </header>
    </div>
  )
}
