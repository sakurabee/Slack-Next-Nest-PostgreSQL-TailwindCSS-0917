"use client";

import { useState, useRef } from "react";
import { EmailTag } from "./EmailTag";
import { EmailInputArea } from "./EmailInputArea";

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
  const [isDuplicate, setIsDuplicate] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const isValidEmail = EMAIL_REGEX.test(value);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setValue(e.target.value);
    setIsTyping(true);
    setIsDuplicate(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setIsTyping(false), 500);
  };

  const handleConfirmEmail = () => {
    if (isValidEmail) {
      if (emails.includes(value)) {
        setIsDuplicate(true);
      } else {
        setIsDuplicate(false);
        const updated = [...emails, value];
        setEmails(updated);
        onEmailsChange?.(updated);
        setValue("");
      }
    } else {
      setValue("");
    }
    setIsEditingEmail(false);
  };

  const handleRemoveEmail = (emailToRemove: string) => {
    const updated = emails.filter((e) => e !== emailToRemove);
    setEmails(updated);
    onEmailsChange?.(updated);
  };

  return (
    <div className="w-[full]">
      <div className="flex flex-wrap gap-[6px] mb-[8px]">
        {emails.map((email) => (
          <EmailTag key={email} email={email} onRemove={handleRemoveEmail} />
        ))}
      </div>

      <EmailInputArea
        value={value}
        isTyping={isTyping}
        isFocused={isFocused}
        isValidEmail={isValidEmail}
        isEditingEmail={isEditingEmail}
        isDuplicate={isDuplicate}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onKeyDown={(e) => { if (e.key === ",") { e.preventDefault(); handleConfirmEmail(); } }}
        onSuggestionClick={handleConfirmEmail}
        onConfirmEmail={handleConfirmEmail}
      />
    </div>
  );
}
