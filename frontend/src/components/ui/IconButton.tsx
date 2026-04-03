'use client'

// @author:Ra IlGwon

type Props = {
  icon: React.ReactNode;
  label?: string;
  onClick?: () => void;
};

export default function IconButton({ icon, label, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="p-1.5 rounded-lg border border-gray-200 hover:bg-[var(--dark-background)] text-[var(--foreground)] cursor-pointer transition "
    >
      {icon}
    </button>
  );
}