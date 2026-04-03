"use client";

import { useState, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClose } from "@fortawesome/free-solid-svg-icons";

const EMAIL_REGEX = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+$/;

interface Props {
  onEmailsChange?: (emails: string[]) => void;
}

export default function EmailTextarea({ onEmailsChange }: Props) {
  const [value, setValue] = useState("");
  const [emails, setEmails] = useState<string[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const [isEditingEmail, setIsEditingEmail] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  const isValidEmail = EMAIL_REGEX.test(value);

  // 🔵 Enter email edit mode
  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    setIsTyping(true);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    timeoutRef.current = setTimeout(() => {
      setIsTyping(false);
    }, 500);
  };

  // 🔵 Confirm email (Enter or blur)
  const handleConfirmEmail = () => {
    if (isValidEmail && !emails.includes(value)) {
      const updated = [...emails, value];
      setEmails(updated);
      onEmailsChange?.(updated);
    }
    setValue("");
    setIsEditingEmail(false);
  };

  const handleSuggestionClick = () => {
    // setIsEditingEmail(true);
    handleConfirmEmail();

    // focus input after render
    // setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleRemoveEmail = (emailToRemove: string) => {
    const updated = emails.filter((e) => e !== emailToRemove);
    setEmails(updated);
    onEmailsChange?.(updated);
  };

  return (
    <div className="w-[full]">

      {/* 🔵 Email Tags */}
      <div className="flex flex-wrap gap-[6px] mb-[8px]">
        {emails.map((email) => (
          <div
            key={email}
            className="
              flex items-center gap-[6px]
              px-[8px] h-[24px]
              rounded-[6px]
              bg-[#2ea1f8]
              text-white text-[12px]
            "
          >
            <svg
              viewBox="0 0 24 24"
              className="w-[13px] h-[13px]"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 2L11 13" />
              <path d="M22 2L15 22L11 13L2 9L22 2Z" />
            </svg>

            <span className="text-[#ffff]">{email}</span>

            <button
              onClick={() => handleRemoveEmail(email)}
              className="
                ml-[2px]
                flex items-center justify-center
                w-[16px] h-[16px]
                hover:text-white
                transition
                leading-none
                border-none
              "
              style={{ background: "none" }}
            >
              <FontAwesomeIcon icon={faClose} style={{ color: "white", background: "none", border: "none" }} />
            </button>
          </div>
        ))}
      </div>

      {/* 🔵 TextArea */}
      <div
        className="
          w-full
          rounded-[8px]
          border border-[#3f3f3f]
          bg-[#1d1c1d]
          px-[12px] py-[10px]
          text-white
          outline-none transition-all duration-[120ms]
          focus-within:ring-4
          focus-within:ring-[#1f4655]
          focus-within:border-[#1d9bf0]
        "
        style={{ position: "relative" }}
      >
        {isTyping && (
          <div className="absolute top-[10px] right-[12px]">
            <svg
              className="w-[16px] h-[16px] spinner"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                cx="12"
                cy="12"
                r="10"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="3"
              />
              <path
                d="M22 12a10 10 0 00-10-10"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        )}
        <textarea
          value={value}
          onChange={handleChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onKeyDown={(e) => {
            if (e.key === ",") {
              e.preventDefault();
              handleConfirmEmail();
            }
          }}
          placeholder="Ex.ellis@gmail.com maria@gmail.com"
          className="
            w-full
            bg-transparent
            outline-none
            border-none
            resize-none
            text-[14px]
            text-[#ffff]
            leading-[1.5]
            
          "
          rows={3}
        />
      </div>

      {/* 🔴 Suggestion Box */}
      {isFocused && value && !isEditingEmail && (
        <div
          onMouseDown={handleSuggestionClick}
          className="
            mt-[8px]
            w-full
            rounded-[8px]
            border border-[#d1d5db]
            bg-[#e5e7eb]
            text-[#1f2937]
            px-[12px] py-[10px]
            text-[14px]
            cursor-pointer
            hover:bg-[#dcdfe3]
            transition
            flex
            gap-[5px]
            justify--center
            items-center
          "
        >
          <svg
            viewBox="0 0 24 24"
            className="w-[15px] h-[15px]"
            fill="none"
            stroke="black"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M22 2L11 13" />
            <path d="M22 2L15 22L11 13L2 9L22 2Z" />
          </svg>
          {isValidEmail ? value : "Keep typing a full email"}
        </div>
      )}

      {/* 🟢 Email Input Mode */}
      {isEditingEmail && (
        <div className="mt-[8px]">
          <textarea
            // ref={inputRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            // onChange={handleChange}
            onBlur={handleConfirmEmail}
            onKeyDown={(e) => {
              if (e.key === ",") {
                e.preventDefault();
                handleConfirmEmail();
              }
            }}
            className="
              w-full
              rounded-[8px]
              border border-[#1a1d21]
              bg-[#1d1c1d]
              px-[12px] py-[10px]
            
            "
            placeholder="Enter email"
          />
        </div>
      )}

    </div>
  );
}
