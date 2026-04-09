"use client";

type Props = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

export default function ImportExportTabs({ activeTab, setActiveTab }: Props) {
  return (
    <div className="border-b px-6">
      <div className="flex gap-6">
        <button
          onClick={() => setActiveTab("import")}
          className={`py-3 border-b-2 ${
            activeTab === "import"
              ? "border-black font-semibold"
              : "border-transparent text-gray-500"
          }`}
        >
          Import
        </button>

        <button
          onClick={() => setActiveTab("export")}
          className={`py-3 border-b-2 ${
            activeTab === "export"
              ? "border-black font-semibold"
              : "border-transparent text-gray-500"
          }`}
        >
          Export
        </button>
      </div>
    </div>
  );
}