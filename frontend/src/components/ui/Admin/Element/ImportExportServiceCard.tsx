"use client";

type Props = {
  title: string;
  description: string;
  src: string;
};

export default function ImportExportServiceCard({ title, description, src }: Props) {
  return (
    <div className="flex items-center justify-between p-2 hover:bg-gray-50 transition">
      <div className="flex items-center gap-4">
        <div className="text-3xl">
          <img src={src} alt="image" width={60} height={60} />
        </div>

        <div>
          <h3 className="font-semibold">{title}</h3>
          <p className="text-gray-500 text-sm">{description}</p>
        </div>
      </div>

      <button className="flex  bg-green-600 text-white text-sm justify-center font-bold w-35 px-2 py-2 rounded-md hover:bg-green-700">
        <img src="/import-white.svg" alt="" width={25} height={25} />Import
      </button>
    </div>
  );
}