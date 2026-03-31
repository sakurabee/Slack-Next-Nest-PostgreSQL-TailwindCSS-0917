"use client";

// DKH

import { WiCloudDown } from "react-icons/wi";

export const Footer = () => {

  return (
    <footer className="mt-18 max-w-7xl mx-auto px-4 py-8">
      {/* <!-- Main footer content --> */}
      <div className="border-t flex justify-between border-gray-200 pt-8">
        {/* <!-- Links row --> */}
        <div className="flex flex-wrap items-center gap-6 text-sm text-gray-600 mb-6">
          <a
            href="#"
            className="hover:underline hover:cursor-pointer flex items-center text-blue-900"
          >
            Download Slack
            <WiCloudDown className="text-[30px]" />
          </a>
          <a
            href="#"
            className="hover:text-blue-900 hover:cursor-pointer  text-gray-500"
          >
            Privacy
          </a>
          <a
            href="#"
            className="hover:text-blue-900 hover:cursor-pointer text-gray-500"
          >
            Terms
          </a>
          <a
            href="#"
            className="hover:text-blue-900 hover:cursor-pointer text-gray-500"
          >
            Cookie Preferences
          </a>
          <a
            href="#"
            className="hover:text-blue-900 hover:cursor-pointer text-gray-500"
          >
            Your Privacy Choices
          </a>
        </div>

        {/* <!-- Copyright and trademark information --> */}
        <div className="text-sm text-gray-500 space-y-2">
          <p>
            ©2026 Slack Technologies, LLC, a Salesforce company. All rights
            reserved.
          </p>
          <p>Various trademarks held by their respective owners.</p>
        </div>
      </div>
    </footer>
  );
};