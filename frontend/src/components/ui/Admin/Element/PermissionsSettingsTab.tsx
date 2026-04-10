import { settingsRows } from '../../../../temp/permissions.constants';
import SettingItem from '@/app/admin/Settings/Perimissions/SettingItem';

export function PermissionsSettingsTab() {
  return (
    <div className="divide-y divide-gray-200">
      {settingsRows.map((row) => (
        <SettingItem key={row.id} item={row} />
      ))}
    </div>
  );
}
