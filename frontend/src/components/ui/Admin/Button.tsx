"use client";

import clsx from "clsx";

type Props = {
  title?: string;
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
};

export default function Button({
  title,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      disabled={disabled || loading}
      className={clsx(
        "rounded-lg font-medium transition-all flex items-center justify-center gap-2",

        // sizes
        size === "sm" && "px-3 py-1 text-sm",
        size === "md" && "px-4 py-2 text-sm",
        size === "lg" && "px-5 py-3 text-base",

        // variants
        variant === "primary" &&
          "bg-green-600 text-white hover:bg-green-700",

        variant === "secondary" &&
          "bg-gray-100 text-gray-800 hover:bg-gray-200",

        variant === "danger" &&
          "bg-red-500 text-white hover:bg-red-600",

        // states
        (disabled || loading) && "opacity-50 cursor-not-allowed"
      )}
    >
      {loading && <span className="animate-spin">⏳</span>}
      {title}
    </button>
  );
}