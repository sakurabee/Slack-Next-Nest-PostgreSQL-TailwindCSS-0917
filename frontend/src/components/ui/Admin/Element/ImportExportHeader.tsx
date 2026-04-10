"use client";

export default function ImportExportHeader() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold flex items-center gap-2">
        <img src="/import_orange.svg" alt="" width={50} height={50} />  Import Data
      </h1>
      
      <p className="mt-3">
        You can import data from other services or Slack workspaces into JeailDocker.
        To begin your import, select a service from the options below.
      </p>

      <p className="mt-3">
        You will be guided through a series of steps to import your data.
        You’ll be able to choose which messages, files, and accounts to import.
      </p>
    </div>
  );
}