"use client";

import { useState } from "react";
import ImportExportHeader from "@/components/ui/Admin/Element/ImportExportHeader";
import ImportExportTabs from "@/components/ui/Admin/Element/ImportExportTabs";
import ImportSection from "@/components/ui/Admin/Element/ImportSection";
import ExportSection from "@/components/ui/Admin/Element/ExportSection";

export default function Page() {
  const [activeTab, setActiveTab] = useState("import");

  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-4xl mx-auto bg-white">
        
        <ImportExportHeader />

        <ImportExportTabs activeTab={activeTab} setActiveTab={setActiveTab} />

        <div className="p-6">
          {activeTab === "import" ? <ImportSection /> : <ExportSection />}
        </div>

      </div>
    </div>
  );
}