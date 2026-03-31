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
      className="p-2 py-1 rounded-md border border-gray-700 hover:bg-[var(--dark-background)] text-[var(--foreground)] cursor-pointer transition "
    >
      {icon}
    </button>
  );
}