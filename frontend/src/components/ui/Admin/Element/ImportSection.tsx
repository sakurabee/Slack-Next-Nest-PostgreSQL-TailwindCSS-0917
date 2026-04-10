"use client";

import ImportExportServiceCard from "./ImportExportServiceCard";


export default function ImportSection() {
  return (
    <div className="space-y-4">
      <ImportExportServiceCard
        title="Slack"
        description="Import your message history and files from another Slack workspace."
        src="/slack.png"
      />

      <ImportExportServiceCard
        title="CSV/Text File"
        description="Import messages in a custom format (such as from a database)."
        src="/csv.png"
      />
    </div>
  );
}