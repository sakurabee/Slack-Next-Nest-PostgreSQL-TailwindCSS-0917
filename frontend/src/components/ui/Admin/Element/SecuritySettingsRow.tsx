"use client";

import SecurityRow from "./SecurityRow";

const signInRows = [
  {
    label: "Two-factor authentication for email sign-in",
    status: "Not required",
    desc: "People can sign in with only their email and password",
    action: "Edit",
  },
  {
    label: "Desktop session duration",
    status: "Disabled",
    desc: "People can stay logged into Slack indefinitely on desktop apps.",
    action: "Edit",
  },
  {
    label: "Mobile session duration",
    status: "Disabled",
    desc: "People can stay logged into Slack indefinitely on mobile apps.",
    action: "Edit",
  },
  {
    label: "Force Password Reset",
    status: null,
    desc: "Force members who sign in with an email address and password to create a new password.",
    action: "Reset",
  },
];

export default function SecuritySettingsRow() {
  return (
    <div className="bg-white border border-gray-200 rounded-lg divide-y divide-gray-100 mb-8">
      {signInRows.map((row) => (
        <SecurityRow
          key={row.label}
          label={row.label}
          status={row.status}
          desc={row.desc}
          action={row.action}
        />
      ))}
    </div>
  );
}
