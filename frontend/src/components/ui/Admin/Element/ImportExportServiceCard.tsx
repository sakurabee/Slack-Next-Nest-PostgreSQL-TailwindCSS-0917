"use client";

type Props = {
  title: string;
  description: string;
  icon: string;
};

export default function ImportExportServiceCard({ title, description, icon }: Props) {
  return (
    <div className="flex items-center justify-between border rounded-lg p-4 hover:bg-gray-50 transition">
      <div className="flex items-center gap-4">
        <div className="text-3xl">{icon}</div>

        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-gray-500 text-sm">{description}</p>
        </div>
      </div>

      <button className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700">
        Import
      </button>
    </div>
  );
}