"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { X } from "lucide-react";
import { FaLock } from 'react-icons/fa';
import { FaGoogle } from "react-icons/fa";
import { api } from "@/services/api";
import { FiLink } from "react-icons/fi";

type Props = {
  modal: boolean;
  onClose: () => void;
  workspaceId?: number | string;
  workspaceName?: string;
};

const InvitePeopleModal = ({ modal, onClose, workspaceId, workspaceName }: Props) => {
  const [email, setEmail] = useState("");
  const [isDuplicate, setIsDuplicate] = useState(false);
  const [isChecking, setIsChecking] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const checkTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reset = useCallback(() => {
    setEmail("");
    setIsDuplicate(false);
    setError(null);
    setSuccess(false);
    onClose();
  }, [onClose]);

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) reset();
  };

  useEffect(() => {
    if (!modal) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") reset();
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [modal, reset]);

  useEffect(() => {
    if (!email || !workspaceId) {
      setIsDuplicate(false);
      return;
    }
    if (checkTimeout.current) clearTimeout(checkTimeout.current);
    checkTimeout.current = setTimeout(async () => {
      setIsChecking(true);
      try {
        const res: any = await api.get(
          `/workspaces/${workspaceId}/invites/check?email=${encodeURIComponent(email)}`
        );
        setIsDuplicate(res.isDuplicate ?? false);
      } catch {
        setIsDuplicate(false);
      } finally {
        setIsChecking(false);
      }
    }, 400);
    return () => {
      if (checkTimeout.current) clearTimeout(checkTimeout.current);
    };
  }, [email, workspaceId]);

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const canSubmit = isValidEmail && !isDuplicate && !isChecking && !isSubmitting;

  const handleConfirm = async () => {
    if (!canSubmit || !workspaceId) return;
    setIsSubmitting(true);
    setError(null);
    try {
      await api.post(`/workspaces/${workspaceId}/invite`, { emails: [email] });
      setSuccess(true);
      setEmail("");
      setIsDuplicate(false);
    } catch {
      setError("Failed to send invite. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!modal) return null;

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
      onClick={handleOverlayClick}
    >
      <div className="w-[560px] bg-white rounded-xl shadow-2xl p-6 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">
            Invite people to {workspaceName ?? "this workspace"}
          </h2>
          <button onClick={reset} className="text-gray-500 hover:text-gray-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg px-4 py-3 text-sm">
            Invite sent successfully.
          </div>
        )}

        <div className="flex flex-col gap-1">
          <label className="text-sm font-semibold text-gray-700">To:</label>
          <input
            type="email"
            placeholder="name@email.com"
            value={email}
            onChange={(e) => { setEmail(e.target.value); setSuccess(false); setError(null); }}
            className={`w-full h-17 pb-[23px] border placeholder-gray-500 rounded-lg px-3 outline-none transition focus:ring-2 ${isDuplicate
              ? "border-red-400 focus:ring-red-200"
              : "border-gray-400 focus:ring-blue-200"
              }`}
          />
          {isDuplicate && (
            <p className="text-red-500 text-xs mt-1">
              This email has already been invited. Please enter a different address.
            </p>
          )}
          {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
        </div>

        <div className="flex items-center gap-2 text-gray-800 font-sans text-sm">
          <div className="flex-1 h-px bg-gray-200" />
          OR
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <button className="w-full cursor-pointer h-8 border border-gray-400 font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 transition text-sm text-gray-900">
          <img src="/auth/Google.svg" alt="Google" className="w-5 h-5" />
          Continue with Google Workspace
        </button>
        <div>
          <p className="pb-[10px] font-sans text-sm text-[#493c3c] font-bold">Invite as:</p>
          <select
            defaultValue="members"
            className="pr-8 px-[7px] py-[6px]  w-full cursor-pointer border border-gray-400 rounded-lg bg-white text-gray-700 focus:outline-none focus:ring-4 focus:ring-sky-200 focus:border-pine-500 transition font-sans text-sm"
          >
            <option value="members">Member</option>
            <option value="workspaces">Guest - limited to select channels, files and directory.</option>
            <option value="sidebar">Working with another company? Add people using Slack Connect</option>
          </select>
        </div>
        <div className="text-sm">
          <p><b>Add to team channels</b> (optional)</p>
          <p className="font-sans text-gray-500 mb-[6px]">Make sure your teammates are in the right conversations from the get go.</p>
          <span className="font-sans text-gray-500 text-[12px]">Suggested: 
            <button className="cursor-pointer text-sm font-bold text-[#1264a3] bg-sky-100 rounded-[5px] p-[1px_3px_1px_3px]">+ <FaLock className="w-3 h-3 inline" /> task-news</button>
            <button className="ml-[5px] cursor-pointer text-sm font-bold font-sans text-[#1264a3] bg-sky-100 rounded-[5px] p-[1px_3px_1px_3px]"> + # new-work-club</button>
          </span>

        </div>
        <div>
          <input
            type="text"
            placeholder="Search channels"
            className="w-full font-sans px-3 py-1 border text-sm border-gray-400 rounded-lg bg-white text-gray-700 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-sky-200 focus:border-sky-500 transition"
          />
        </div>

        <div className="flex justify-between items-center gap-3 pt-2 border-gray-100">
          <div className="text-[#1264a3] text-sm font-sans cursor-pointer">
            <FiLink className="w-4 h-4 text-[#1264a3] inline mr-[14px]" />
            <span>Copy invite link</span>
          </div>
          <button
            onClick={handleConfirm}
            disabled={!canSubmit}
            className={`px-5 py-2 rounded-md text-sm text-gray-700 font-bold transition ${canSubmit
              ? "bg-[#4a154b] text-white hover:bg-[#611f69] cursor-pointer"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
          >
            {isSubmitting ? "Sending…" : "Send"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default InvitePeopleModal;
