'use client'

// @author:Ra IlGwon

type Props = {
  icon: React.ReactNode;
  label?: string;
  onClick?: () => void;
};

export default function MoreIconButton({ icon, label, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="h-8 flex items-center gap-1 text-2xl font-sans font-bold text-gray-600 p-1 rounded-lg hover:bg-[var(--dark-background)] text-[var(--foreground)] cursor-pointer transition "
    >
      {icon}
      {label}
    </button>
  );
}