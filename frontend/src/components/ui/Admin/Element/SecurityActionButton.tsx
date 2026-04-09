"use client";

type Props = {
    label: string;
    onClick?: () => void;
};

export default function SecurityActionButton({ label, onClick }: Props) {
    return (
        <button
            onClick={onClick}
            className="shrink-0 px-3 py-1.5 border border-gray-300 text-sm rounded-md text-gray-700 hover:bg-gray-50"
        >
            {label}
        </button>
    );
}
