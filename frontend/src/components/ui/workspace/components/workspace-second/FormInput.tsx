
"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value: string;
  onChange: (value: string) => void;
}

const FormInput = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, value, onChange, ...props }, ref) => {
    const [touched, setTouched] = React.useState(false);
    const isError = touched && value.trim() === "";

    return (
      <div className="w-full">
        <input
          ref={ref}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => setTouched(true)}
          className={cn(
            "w-full h-[44px] px-[12px] rounded-[8px] border-solid text-[14px]",
            "bg-[#1a1d21] text-[white]",
            "outline-none transition-all duration-200",
            //  CRITICAL FIX: visible focus ring
            "border-[1px] border-[#2ba5ce] focus:ring-4 focus:ring-[#1f4655] focus:outline-none",
            isError
              ? "border-[1px] border-[#ef4444] focus:ring-4 focus:ring-[#ef44447f] focus:outline-none"
              : "border-[#c4c4c4] focus:border-[#1d9bf0]",
            className
          )}
          {...props}
        />

        {isError && (
          <p className="mt-[6px] text-[14px]" style={{ color: "#ef4444" }}>
            This field is required.
          </p>
        )}
      </div>
    );
  }
);

FormInput.displayName = "Input";

export default FormInput;