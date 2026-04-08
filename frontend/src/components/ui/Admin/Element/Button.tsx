"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  loading?: boolean;
  icon?: React.ReactNode;
};

export function Button({
  children,
  loading = false,
  icon,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={cn(
        "inline-flex items-center gap-2 cursor-pointer",
        "px-4 py-2 rounded-md text-sm font-semibold",
        "bg-[#148567] hover:bg-[#126f5b]",
        "text-white",
        "transition-all duration-150",
        "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#148567]",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        className
      )}
      {...props}
    >
      {loading && <Spinner />}

      {!loading && icon && (
        <span className="flex items-center">{icon}</span>
      )}

      <span>{children}</span>
    </button>
  );
}

function Spinner() {
  return (
    <span
      className="
        w-4 h-4
        border-2 border-white/70
        border-t-transparent
        rounded-full
        animate-spin
      "
    />
  );
}