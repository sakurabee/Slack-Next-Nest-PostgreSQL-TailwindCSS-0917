"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { FaLink, FaGoogle } from "react-icons/fa";

type Props = {
  modal: boolean;
  onClose: () => void;
};

type Role = "member" | "admin" | "guest";

const InvitePeopleModal = ({ modal, onClose }: Props) => {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<Role>("member");
  const [channelName, setChannelName] = useState("");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const reset = () => {
    setEmail("");
    setRole("member");
    onClose();
  };

  const handleSend = () => {
    console.log({ email, role });
    reset();
  };

  const handleChannel = () => {
    console.log({ email, role });
    reset();
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  if (!modal) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="w-[650px] h-fit bg-white rounded-xl shadow-2xl p-6 flex flex-col gap-4">
        {/* HEADER */}
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-700">Invite people to MIDAS</h2>
          <button onClick={reset}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* EMAIL INPUT */}
        <span className="text-[15px] -mb-3 font-bold text-gray-600">To:</span>
        <input
          type="email"
          placeholder="name@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full h-20 max-h-20 border border-gray-500 rounded-xl px-3 pb-6 outline-none focus:ring-3 focus:ring-blue-300"
        />

        {/* OR */}
        <div className="flex items-center gap-2 text-gray-800 text-sm">
          <div className="flex-1 h-px bg-gray-200" />
          OR
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* GOOGLE BUTTON */}
        <div className="relative w-full">
          <button
            className="w-full h-10 border border-gray-500 font-bold cursor-pointer rounded-lg py-1 flex items-center justify-center gap-2 hover:bg-gray-50 group"
          >
            <FaGoogle className="w-4 h-4 text-orange-500" />
            Continue with Google Workspace
            <div className="absolute left-[35%] -top-20 w-50 text-center rounded-md p-2 text-sm text-white bg-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Use Google Workspace directory <span className="text-gray-500">to find your cowerkers'email addresses.</span>
              <span className="absolute left-[40%] -bottom-0 w-0 h-0 border-l-[10px] border-r-[10px] border-t-[10px] border-gray-900 border-t-transparent border-l-transparent rotate-45"></span>
            </div>
          </button>

          {/* Google Text on Hover */}
        </div>

        {/* INVITE AS - Custom Dropdown */}
        <div className="relative">
          <label className="text-md font-bold text-gray-700">Invite as:</label>
          <div
            onClick={toggleDropdown}
            className="mt-2 w-full h-10 border border-gray-300 rounded-md px-4 py-2 text-gray-700 cursor-pointer hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 ease-in-out"
          >
            {role.charAt(0).toUpperCase() + role.slice(1)}
          </div>

          {isDropdownOpen && (
            <div className="absolute -left-5 right-0 bg-white border border-gray-300 rounded-md mt-1 shadow-lg max-h-48 w-[640px] overflow-y-auto transition-all duration-200 ease-in-out">
              {["member", "guest", "admin"].map((roleOption) => (
                <div
                  key={roleOption}
                  onClick={() => {
                    setRole(roleOption as Role);
                    setIsDropdownOpen(false);
                  }}
                  className="px-4 py-2 text-gray-700 cursor-pointer hover:bg-blue-100 transition-all duration-200"
                >
                  {roleOption.charAt(0).toUpperCase() + roleOption.slice(1)}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* CHANNELS */}
        <div>
          <p className="text-sm text-gray-700 mb-2">
            <span className="text-[15px] font-bold">Add to team channels </span>(optional)
          </p>
          <p className="text-gray-400 -mt-2 text-[15px]">Make sure your teammates are in the right conversations from the get-go.</p>

          <div className="flex gap-2 flex-wrap mt-1">
            <div>
              <span className="text-gray-600 text-[15px] ">Suggested: </span>
              {["#general", "#notification-check", "#support-hub"].map(
                (channel) => (
                  <span
                    key={channel}
                    className="px-3 py-1 bg-blue-100 text-sky-600 rounded-md text-md cursor-pointer"
                  >
                    <span className="text-xl">+</span> {channel}
                  </span>
                )
              )}
            </div>
            <input
              type="text"
              placeholder="Search channels"
              value={channelName}
              onChange={(e) => setChannelName(e.target.value)}
              className="w-full h-10 border border-gray-500 rounded-lg px-3 p-1 outline-none focus:ring-3 focus:ring-blue-300"
            />
          </div>
        </div>

        {/* FOOTER */}
        <div className="flex justify-between items-center my-5">
          <div className="flex items-center gap-3">
            <button className="text-blue-400 text-md hover: flex items-center gap-3 cursor-pointer">
              <FaLink />
              Copy invite link
            </button>
            <span className="text-gray-400 text-[15px]">- Edit link settings</span>
          </div>
          <button
            onClick={handleChannel}
            className="w-20 bg-gray-200 text-gray-700 font-bold px-4 py-1 rounded-md disabled:opacity-50 cursor-pointer"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvitePeopleModal;