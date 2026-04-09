"use client";

type Props = {
  status?: string | null;
  desc: string;
};

export default function SecurityRowContent({ status, desc }: Props) {
  return (
    <div className="flex-1">
      {status && (
        <p className="text-sm font-medium text-gray-900">{status}</p>
      )}
      <p className="text-sm text-gray-500">{desc}</p>
    </div>
  );
}