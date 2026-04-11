'use client';

import { AdminHeader } from '@/components/Layout/admin/adminHeader';
import { TableSearch } from '@/components/ui/Admin/Element/TableSearch';
import { ToggleTable } from '@/components/ui/Admin/Element/ToggleTable';

// true  = checkmark shown by default
// false = empty by default
// All cells are clickable to toggle
const permissions = [
  { permissions: "Add and edit custom emoji", col_1: false, col_2: false, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Archive channels", col_1: false, col_2: false, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Convert group conversation to private channel", col_1: false, col_2: false, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Convert private channels to public", col_1: false, col_2: false, col_3: false, col_4: true, col_5: true, col_6: true },
  { permissions: "Convert public channels to private", col_1: false, col_2: false, col_3: false, col_4: true, col_5: true, col_6: true },
  { permissions: "Create and edit user groups", col_1: false, col_2: false, col_3: false, col_4: true, col_5: true, col_6: true },
  { permissions: "Create canvas templates for a team", col_1: false, col_2: false, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Create channel email addresses", col_1: false, col_2: false, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Create list templates for a team", col_1: false, col_2: false, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Create private channels", col_1: false, col_2: true, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Create public channels", col_1: false, col_2: false, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Create templates for a team", col_1: false, col_2: false, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Deactivate user groups", col_1: false, col_2: false, col_3: false, col_4: true, col_5: true, col_6: true },
  { permissions: "Delete custom emoji", col_1: false, col_2: false, col_3: false, col_4: true, col_5: true, col_6: true },
  { permissions: "Delete messages from apps/bots", col_1: false, col_2: false, col_3: false, col_4: true, col_5: true, col_6: true },
  { permissions: "Delete own messages", col_1: false, col_2: false, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Edit channel posting restrictions", col_1: false, col_2: false, col_3: false, col_4: true, col_5: true, col_6: true },
  { permissions: "Invite members to channels", col_1: true, col_2: true, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Manage channel bookmarks", col_1: false, col_2: false, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Manage emoji", col_1: false, col_2: false, col_3: false, col_4: true, col_5: true, col_6: true },
  { permissions: "Manage workspace members", col_1: false, col_2: false, col_3: false, col_4: true, col_5: true, col_6: true },
  { permissions: "Pin messages", col_1: false, col_2: true, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Remove members from channels", col_1: false, col_2: false, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Rename channels", col_1: false, col_2: false, col_3: false, col_4: true, col_5: true, col_6: true },
  { permissions: "Set channel description", col_1: false, col_2: true, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Set channel topic", col_1: false, col_2: true, col_3: true, col_4: true, col_5: true, col_6: true },
  { permissions: "Upload files", col_1: true, col_2: true, col_3: true, col_4: true, col_5: true, col_6: true },
] as const satisfies Record<string, unknown>[];

export default function RolePermissionsPage() {
  return (
    <div className="flex flex-col h-full bg-white">
      <AdminHeader
        title="Account Types"
        description="Below you can set the permissions for each of the basic Slack account types."
        linkText="Learn more"
        buttonShow={false}
      />

      <TableSearch
        memberCount={permissions.length}
        label="permission"
        searchPlaceholder="Filter by name or keyword..."
      />

      <div className="flex-1 px-6 py-4">
        <ToggleTable
          data={permissions as unknown as Record<string, unknown>[]}
          leftColumn={{ key: "permissions", title: "Permission" }}
          columns={[
            { key: "col_1", title: "Single-Channel Guest" },
            { key: "col_2", title: "Multi-Channel Guest" },
            { key: "col_3", title: "Member" },
            { key: "col_4", title: "Workspace Admin" },
            { key: "col_5", title: "Workspace Owner" },
            { key: "col_6", title: "Workspace Primary Owner" },
          ]}
        />
      </div>
    </div>
  );
}
