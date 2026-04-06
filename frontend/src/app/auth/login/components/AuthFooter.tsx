"use client";

import { GoGlobe, GoChevronDown } from "react-icons/go";

export function AuthFooter() {
    return (
        <>
            <div className="text-center text-[15px] w-100 text-[#1d1c1d]">
                By continuing, you're agreeing to our{" "}
                <a target="_blank" className="border-dotted border-b" href="/main-services-agreement" rel="noopener noreferrer">Main Services Agreement</a>,{" "}
                <a target="_blank" className="border-dotted border-b" href="/terms-of-service/user" rel="noopener noreferrer">User Terms of Service</a>, and{" "}
                <a target="_blank" className="border-dotted border-b" href="/slack-supplemental-terms" rel="noopener noreferrer">Slack Supplemental Terms</a>.
                Additional disclosures are available in our{" "}
                <a target="_blank" className="border-dotted border-b" href="/privacy-policy" rel="noopener noreferrer">Privacy Policy</a> and{" "}
                <a target="_blank" className="border-dotted border-b" href="/cookie-policy" rel="noopener noreferrer">Cookie Policy</a>.
            </div>
            <div className="w-100 flex flex-row justify-center py-8 gap-3">
                <a target="_blank" className="text-[15px] text-[#696969] hover:underline cursor-pointer" href="/legal" rel="noopener noreferrer">Privacy &amp; Terms</a>
                <a target="_blank" className="text-[15px] text-[#696969] hover:underline cursor-pointer" href="/help/requests/new" rel="noopener noreferrer">Contact Us</a>
                <a target="_blank" className="flex flex-row items-center text-[15px] text-[#696969] hover:underline cursor-pointer" href="#" rel="noopener noreferrer">
                    <GoGlobe /><span className="px-1">Change region</span><GoChevronDown />
                </a>
            </div>
        </>
    );
}
